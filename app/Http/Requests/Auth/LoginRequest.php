<?php

namespace App\Http\Requests\Auth;

use Illuminate\Auth\Events\Lockout;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\RateLimiter;
use Illuminate\Support\Str;
use Illuminate\Validation\ValidationException;
use Illuminate\Support\Facades\Cache;
use App\Models\User;

class LoginRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'email' => ['nullable', 'string', 'email'],
            'phone' => ['nullable', 'string'],
            'password' => ['nullable', 'string'],
            'otp' => ['nullable', 'string', 'digits:6'],
        ];
    }

    /**
     * Attempt to authenticate the request's credentials.
     *
     * @throws \Illuminate\Validation\ValidationException
     */
    public function authenticate(): void
    {
        $this->ensureIsNotRateLimited();

        $email = $this->email;
        $phone = $this->phone;
        $password = $this->password;
        $otp = $this->otp;

        if ($password) {
            // Admin Login Flow (Email + Password)
            if (! Auth::attempt(['email' => $email, 'password' => $password], $this->boolean('remember'))) {
                RateLimiter::hit($this->throttleKey());

                throw ValidationException::withMessages([
                    'email' => trans('auth.failed'),
                ]);
            }
        } elseif ($otp) {
            // User Login Flow (Phone + OTP)
            $cachedOtp = Cache::get('otp_' . $phone);

            if (!$cachedOtp || $cachedOtp != $otp) {
                RateLimiter::hit($this->throttleKey());

                throw ValidationException::withMessages([
                    'otp' => 'The provided OTP is incorrect.',
                ]);
            }

            $user = User::where('phone', $phone)->first();

            if (!$user) {
                throw ValidationException::withMessages([
                    'phone' => 'User not found.',
                ]);
            }

            Auth::login($user, $this->boolean('remember'));
            Cache::forget('otp_' . $phone);
        } else {
            throw ValidationException::withMessages([
                'email' => 'Authentication credentials missing.',
            ]);
        }

        RateLimiter::clear($this->throttleKey());
    }

    /**
     * Ensure the login request is not rate limited.
     *
     * @throws \Illuminate\Validation\ValidationException
     */
    public function ensureIsNotRateLimited(): void
    {
        if (! RateLimiter::tooManyAttempts($this->throttleKey(), 5)) {
            return;
        }

        event(new Lockout($this));

        $seconds = RateLimiter::availableIn($this->throttleKey());

        throw ValidationException::withMessages([
            'email' => trans('auth.throttle', [
                'seconds' => $seconds,
                'minutes' => ceil($seconds / 60),
            ]),
        ]);
    }

    /**
     * Get the rate limiting throttle key for the request.
     */
    public function throttleKey(): string
    {
        return Str::transliterate(Str::lower($this->string('email')).'|'.$this->ip());
    }
}
