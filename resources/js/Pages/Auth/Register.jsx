import { useEffect, useState } from 'react';
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import { Head, Link, useForm } from '@inertiajs/react';
import { ArrowRight, Lock, Mail, User, Eye, EyeOff, Phone, Send } from 'lucide-react';
import axios from 'axios';

export default function Register() {
    const [otpSent, setOtpSent] = useState(false);
    const [sendingOtp, setSendingOtp] = useState(false);
    const [otpError, setOtpError] = useState(null);
    const [resendCountdown, setResendCountdown] = useState(0);

    const { data, setData, post, processing, errors, reset, setError, clearErrors } = useForm({
        name: '',
        email: '',
        phone: '',
        otp: '',
    });

    useEffect(() => {
        if (resendCountdown <= 0) {
            return;
        }

        const intervalId = setInterval(() => {
            setResendCountdown((prev) => (prev > 0 ? prev - 1 : 0));
        }, 1000);

        return () => clearInterval(intervalId);
    }, [resendCountdown]);

    const startResendCountdown = (seconds = 60) => {
        const nextSeconds = Number(seconds);
        setResendCountdown(Number.isFinite(nextSeconds) && nextSeconds > 0 ? nextSeconds : 60);
    };

    const sendOtp = async () => {
        let hasError = false;
        
        if (!data.email) {
            setError('email', 'Email is required.');
            hasError = true;
        }
        
        if (!data.phone) {
            setError('phone', 'Phone number is required.');
            hasError = true;
        } else if (data.phone.length !== 10) {
            setError('phone', 'Phone number must be exactly 10 digits.');
            hasError = true;
        } else if (otpSent && resendCountdown > 0) {
            setOtpError(`Please wait ${resendCountdown}s before resending OTP.`);
            hasError = true;
        }

        if (hasError) return;
        
        setSendingOtp(true);
        setOtpError(null);
        clearErrors();
        
        try {
            const response = await axios.post(route('otp.send'), {
                email: data.email,
                phone: data.phone,
                type: 'register'
            });
            setOtpSent(true);
            startResendCountdown(response?.data?.retry_after ?? 60);
        } catch (error) {
            const retryAfter = error.response?.data?.retry_after;
            if (retryAfter) {
                startResendCountdown(retryAfter);
            }

            const backendErrors = error.response?.data?.errors;
            if (backendErrors) {
                Object.keys(backendErrors).forEach(field => {
                    setError(field, backendErrors[field]);
                });
            } else {
                setOtpError(error.response?.data?.message || 'Failed to send OTP. Please try again.');
            }
        } finally {
            setSendingOtp(false);
        }
    };

    const submit = (e) => {
        e.preventDefault();

        post(route('register'));
    };

    return (
        <>
            <Head title="Register" />

            <div className="flex min-h-screen">
                {/* Left Side - Visuals & Branding */}
                <div className="hidden sm:flex w-1/2 relative bg-dark items-center justify-center overflow-hidden">
                    <div className="absolute inset-0 z-0">
                        {/* Abstract Background - slightly different hue/position than Login for variety */}
                        <div className="absolute bottom-0 left-0 w-full h-full bg-gradient-to-tr from-secondary/30 to-primary/30 rounded-full blur-3xl animate-blob"></div>
                        <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-bl from-primary/30 to-secondary/30 rounded-full blur-3xl animate-blob animation-delay-2000"></div>

                        {/* Subtle Grid */}
                        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
                    </div>

                    <div className="relative z-10 p-12 text-white max-w-sm">
                        <h2 className="text-4xl font-bold font-display mb-6 leading-tight">
                            Join the Cooling Revolution.
                        </h2>
                        <p className="text-sm text-slate-300 leading-relaxed mb-8">
                            Create your account today to unlock exclusive rental plans, priority support, and a seamless dashboard experience.
                        </p>

                        {/* Feature List */}
                        <ul className="space-y-4 text-sm font-medium text-slate-200">
                            <li className="flex items-center gap-3">
                                <div className="h-2 w-2 rounded-full bg-secondary"></div>
                                Zero Paperwork Hassle
                            </li>
                            <li className="flex items-center gap-3">
                                <div className="h-2 w-2 rounded-full bg-primary"></div>
                                24/7 Customer Support
                            </li>
                            <li className="flex items-center gap-3">
                                <div className="h-2 w-2 rounded-full bg-secondary"></div>
                                Flexible Upgrade Options
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Right Side - Registration Form */}
                <div className="w-full sm:w-1/2 bg-white flex items-center justify-center p-8 sm:p-12">
                    <div className="w-full max-w-md space-y-8">

                        <div className="text-center sm:text-left">
                            <Link href="/" className="inline-flex items-center gap-3 mb-8 group">
                                <span className="sr-only">Rentnest</span>
                                <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white shadow-lg ring-1 ring-slate-200 transition-transform duration-300 group-hover:scale-105 overflow-hidden">
                                    <img
                                        src="/images/logo.png"
                                        alt="Rentnest logo"
                                        className="h-12 w-12 object-contain"
                                    />
                                </span>
                                <span className="flex flex-col">
                                    <span className="font-display text-2xl font-bold leading-none bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                                        Rentnest
                                    </span>
                                    <span className="mt-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-500">
                                        Cooling Solutions
                                    </span>
                                </span>
                            </Link>

                            <h2 className="text-3xl font-bold tracking-tight text-dark font-display">Create an account</h2>
                            <p className="mt-2 text-sm text-slate-600">
                                Already have an account?{' '}
                                <Link href={route('login')} className="font-semibold text-primary hover:text-secondary transition-colors">
                                    Log in
                                </Link>
                            </p>
                        </div>

                        <form onSubmit={submit} className="mt-8 space-y-6">
                            <div className="space-y-5">

                                {/* Name Field */}
                                <div>
                                    <InputLabel htmlFor="name" value="Full Name" />
                                    <div className="relative mt-2">
                                        <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                                            <User className="h-5 w-5 text-slate-400" aria-hidden="true" />
                                        </div>
                                        <TextInput
                                            id="name"
                                            name="name"
                                            value={data.name}
                                            className="block w-full rounded-xl border-0 py-2.5 pl-10 text-slate-900 shadow-sm ring-1 ring-inset ring-slate-300 placeholder:text-slate-400 focus:ring-2 focus:ring-inset focus:ring-primary sm:text-sm sm:leading-6"
                                            autoComplete="name"
                                            isFocused={true}
                                            onChange={(e) => setData('name', e.target.value)}
                                            required
                                            placeholder="John Doe"
                                        />
                                    </div>
                                    <InputError message={errors.name} className="mt-2" />
                                </div>

                                {/* Email Field */}
                                <div>
                                    <InputLabel htmlFor="email" value="Email address" />
                                    <div className="relative mt-2">
                                        <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                                            <Mail className="h-5 w-5 text-slate-400" aria-hidden="true" />
                                        </div>
                                        <TextInput
                                            id="email"
                                            type="email"
                                            name="email"
                                            value={data.email}
                                            className="block w-full rounded-xl border-0 py-2.5 pl-10 text-slate-900 shadow-sm ring-1 ring-inset ring-slate-300 placeholder:text-slate-400 focus:ring-2 focus:ring-inset focus:ring-primary sm:text-sm sm:leading-6"
                                            autoComplete="username"
                                            onChange={(e) => setData('email', e.target.value)}
                                            required
                                            placeholder="you@example.com"
                                        />
                                    </div>
                                    <InputError message={errors.email} className="mt-2" />
                                    {otpError && <div className="mt-2 text-sm text-red-600">{otpError}</div>}
                                </div>

                                {/* Phone Field */}
                                <div>
                                    <InputLabel htmlFor="phone" value="Phone Number" />
                                    <div className="relative mt-2">
                                        <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                                            <Phone className="h-5 w-5 text-slate-400" aria-hidden="true" />
                                        </div>
                                        <TextInput
                                            id="phone"
                                            name="phone"
                                            value={data.phone}
                                            className="block w-full rounded-xl border-0 py-2.5 pl-10 text-slate-900 shadow-sm ring-1 ring-inset ring-slate-300 placeholder:text-slate-400 focus:ring-2 focus:ring-inset focus:ring-primary sm:text-sm sm:leading-6"
                                            onChange={(e) => {
                                                const val = e.target.value.replace(/\D/g, '').slice(0, 10);
                                                setData('phone', val);
                                            }}
                                            required
                                            placeholder="9876543210"
                                            maxLength="10"
                                            pattern="[0-9]{10}"
                                            title="Please enter exactly 10 digits"
                                        />
                                    </div>
                                    <InputError message={errors.phone} className="mt-2" />
                                </div>

                                {otpSent && (
                                    <div className="animate-in fade-in slide-in-from-top-4 duration-300">
                                        <InputLabel htmlFor="otp" value="Enter OTP" />
                                        <div className="relative mt-2">
                                            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                                                <Lock className="h-5 w-5 text-slate-400" aria-hidden="true" />
                                            </div>
                                            <TextInput
                                                id="otp"
                                                type="text"
                                                name="otp"
                                                value={data.otp}
                                                className="block w-full rounded-xl border-0 py-2.5 pl-10 text-slate-900 shadow-sm ring-1 ring-inset ring-slate-300 placeholder:text-slate-400 focus:ring-2 focus:ring-inset focus:ring-primary sm:text-sm sm:leading-6"
                                                onChange={(e) => setData('otp', e.target.value)}
                                                placeholder="123456"
                                                required
                                            />
                                        </div>
                                        <InputError message={errors.otp} className="mt-2" />
                                        <div className="mt-2 flex items-center justify-between gap-3">
                                            <p className="text-xs text-slate-500">
                                                OTP sent to your phone number.
                                            </p>
                                            <button
                                                type="button"
                                                onClick={sendOtp}
                                                disabled={sendingOtp || resendCountdown > 0}
                                                className="text-xs font-semibold text-primary hover:text-secondary disabled:cursor-not-allowed disabled:text-slate-400"
                                            >
                                                {sendingOtp
                                                    ? 'Sending...'
                                                    : resendCountdown > 0
                                                        ? `Resend in ${resendCountdown}s`
                                                        : 'Resend OTP'}
                                            </button>
                                        </div>
                                    </div>
                                )}
                            </div>

                            <div>
                                {otpSent ? (
                                    <PrimaryButton className="flex w-full justify-center rounded-xl bg-primary px-3 py-3 text-sm font-semibold leading-6 text-white shadow-sm hover:bg-secondary transition-all duration-300 hover:scale-[1.02]" disabled={processing}>
                                        Verify & Create Account <ArrowRight className="ml-2 h-4 w-4" />
                                    </PrimaryButton>
                                ) : (
                                    <button
                                        type="button"
                                        onClick={sendOtp}
                                        disabled={sendingOtp || !data.email || !data.name || !data.phone || data.phone.length !== 10}
                                        className="flex w-full justify-center rounded-xl bg-primary px-3 py-3 text-sm font-semibold leading-6 text-white shadow-sm hover:bg-secondary disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 hover:scale-[1.02]"
                                    >
                                        {sendingOtp ? 'Sending...' : 'Send OTP'} <Send className="ml-2 h-4 w-4" />
                                    </button>
                                )}
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </>
    );
}
