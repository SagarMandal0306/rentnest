<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Models\User;
use App\Services\Notification\NotificationService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Validator;

class OTPController extends Controller
{
    private const OTP_EXPIRY_MINUTES = 10;
    private const RESEND_COOLDOWN_SECONDS = 60;

    /**
     * Send OTP to the user's email or phone.
     */
    public function send(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'identifier' => 'required_if:type,login|string',
            'email' => 'required_if:type,register|email',
            'phone' => 'required_if:type,register|string',
            'type' => 'required|in:login,register',
        ]);

        if ($validator->fails()) {
            return response()->json(['errors' => $validator->errors()], 422);
        }

        $identifier = $request->identifier;
        $type = $request->type;

        // If login, check if user exists
        if ($type === 'login') {
            $user = User::where('phone', $identifier)->first();
            if (!$user) {
                return response()->json(['message' => 'User not found.', 'field' => 'phone'], 404);
            }
        }

        // If register, check if user already exists
        if ($type === 'register') {
            $email = $request->email;
            $phone = $request->phone;
            $regErrors = [];

            if (User::where('email', $email)->exists()) {
                $regErrors['email'] = 'This email already exists.';
            }
            if (User::where('phone', $phone)->exists()) {
                $regErrors['phone'] = 'This number already exists.';
            }

            if (!empty($regErrors)) {
                return response()->json([
                    'message' => 'The given data was invalid.',
                    'errors' => $regErrors
                ], 422);
            }
            
            $identifier = $phone; // Use phone for OTP key
        }

        $cooldownKey = 'otp_last_sent_' . $identifier;
        $lastSentAt = (int) Cache::get($cooldownKey, 0);
        if ($lastSentAt) {
            $elapsed = now()->timestamp - $lastSentAt;
            if ($elapsed < self::RESEND_COOLDOWN_SECONDS) {
                $retryAfter = self::RESEND_COOLDOWN_SECONDS - $elapsed;

                return response()->json([
                    'message' => "Please wait {$retryAfter} seconds before resending OTP.",
                    'retry_after' => $retryAfter,
                ], 429);
            }
        }

        // Generate 6-digit OTP
        $otp = rand(100000, 999999);

        // Store in cache for 10 minutes
        Cache::put('otp_' . $identifier, $otp, now()->addMinutes(self::OTP_EXPIRY_MINUTES));
        Cache::put($cooldownKey, now()->timestamp, now()->addSeconds(self::RESEND_COOLDOWN_SECONDS));

        // Log OTP for verification (as requested)
        Log::info("OTP for {$identifier} ({$type}): {$otp}");

        // $notificationService =(new NotificationService());
        // $notificationService->sendOtp(null, $otp, ['sms'], $identifier);

        return response()->json([
            'message' => 'OTP sent successfully.',
            'retry_after' => self::RESEND_COOLDOWN_SECONDS,
            'otp' => $otp,
        ]);
    }
}
