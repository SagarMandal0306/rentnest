import { useEffect, useState } from 'react';
import Checkbox from '@/Components/Checkbox';
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import GuestLayout from '@/Layouts/GuestLayout';
import MainLayout from '@/Layouts/MainLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import { ArrowRight, Lock, Mail, Eye, EyeOff, Send, Phone } from 'lucide-react';
import axios from 'axios';

export default function Login({ status, canResetPassword }) {
    const [otpSent, setOtpSent] = useState(false);
    const [sendingOtp, setSendingOtp] = useState(false);
    const [otpError, setOtpError] = useState(null);
    const [resendCountdown, setResendCountdown] = useState(0);

    const { data, setData, post, processing, errors, reset, setError, clearErrors } = useForm({
        phone: '',
        otp: '',
        remember: false,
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
        if (!data.phone) {
            setError('phone', 'Phone number is required.');
            return;
        } else if (data.phone.length !== 10) {
            setError('phone', 'Phone number must be exactly 10 digits.');
            return;
        } else if (otpSent && resendCountdown > 0) {
            setOtpError(`Please wait ${resendCountdown}s before resending OTP.`);
            return;
        }

        setSendingOtp(true);
        setOtpError(null);
        clearErrors();
        try {
            const response = await axios.post(route('otp.send'), {
                identifier: data.phone,
                type: 'login'
            });
            setOtpSent(true);
            startResendCountdown(response?.data?.retry_after ?? 60);
        } catch (error) {
            const retryAfter = error.response?.data?.retry_after;
            if (retryAfter) {
                startResendCountdown(retryAfter);
            }
            setOtpError(error.response?.data?.message || 'Failed to send OTP. Please try again.');
        } finally {
            setSendingOtp(false);
        }
    };

    const submit = (e) => {
        e.preventDefault();

        post(route('login'));
    };

    return (
        <>
            <Head title="Log in" />

            <div className="flex min-h-screen">
                {/* Left Side - Visuals & Branding */}
                <div className="hidden sm:flex w-1/2 relative bg-dark items-center justify-center overflow-hidden">
                    <div className="absolute inset-0 z-0">
                        {/* Abstract Background - Updated to primary/secondary */}
                        <div className="absolute top-0 -left-1/4 w-full h-full bg-gradient-to-br from-primary/30 to-secondary/30 rounded-full blur-3xl animate-blob"></div>
                        <div className="absolute bottom-0 -right-1/4 w-full h-full bg-gradient-to-tl from-secondary/30 to-primary/30 rounded-full blur-3xl animate-blob animation-delay-2000"></div>

                        {/* Subtle Grid */}
                        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
                    </div>

                    <div className="relative z-10 p-12 text-white max-w-sm">
                        <h2 className="text-4xl font-bold font-display mb-6 leading-tight">
                            Redefining Comfort Standards.
                        </h2>
                        <p className="text-sm text-slate-300 leading-relaxed mb-8">
                            Access your account to manage rentals, view invoices, and request support.
                            Experience seamless cooling solutions at your fingertips.
                        </p>

                        {/* Testimonial or Trust Badge */}
                        <div className="flex items-center gap-4 bg-white/10 backdrop-blur-md p-4 rounded-xl border border-white/10">
                            <div className="flex -space-x-2">
                                <img className="w-8 h-8 rounded-full border-2 border-dark" src="https://i.pravatar.cc/100?img=1" alt="User" />
                                <img className="w-8 h-8 rounded-full border-2 border-dark" src="https://i.pravatar.cc/100?img=2" alt="User" />
                                <img className="w-8 h-8 rounded-full border-2 border-dark" src="https://i.pravatar.cc/100?img=3" alt="User" />
                            </div>
                            <p className="text-sm font-medium">Trusted by 5,000+ customers</p>
                        </div>
                    </div>
                </div>

                {/* Right Side - Login Form */}
                <div className="w-full sm:w-1/2 bg-white flex items-center justify-center p-8 sm:p-16">
                    <div className="w-full max-w-md space-y-8">

                        <div className="text-center sm:text-left">
                            <Link href="/" className="inline-flex items-center gap-3 mb-8 group">
                                <span className="sr-only">Rentnest</span>
                                <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white shadow-lg ring-1 ring-slate-200 transition-transform duration-300 group-hover:scale-105 overflow-hidden">
                                    <img
                                        src="/images/logo.png"
                                        alt="Rentnest logo"
                                        className="h-40 w-40 object-contain"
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

                            <h2 className="text-3xl font-bold tracking-tight text-dark font-display">Welcome back</h2>
                            <p className="mt-2 text-sm text-slate-600">
                                Don't have an account?{' '}
                                <Link href={route('register')} className="font-semibold text-primary hover:text-secondary transition-colors">
                                    Sign up for free
                                </Link>
                            </p>
                        </div>

                        {status && (
                            <div className="mb-4 rounded-sm bg-primary/10 p-4 text-sm font-medium text-primary border border-primary/20">
                                {status}
                            </div>
                        )}

                        <form onSubmit={submit} className="mt-8 space-y-6">
                            <div className="space-y-5">
                                <div>
                                    <InputLabel htmlFor="phone" value="Phone Number" />
                                    <div className="relative mt-2">
                                        <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                                            <Phone className="h-5 w-5 text-slate-400" aria-hidden="true" />
                                        </div>
                                        <TextInput
                                            id="phone"
                                            type="text"
                                            name="phone"
                                            value={data.phone}
                                            className="block w-full rounded-xl border-0 py-2.5 pl-10 text-slate-900 shadow-sm ring-1 ring-inset ring-slate-300 placeholder:text-slate-400 focus:ring-2 focus:ring-inset focus:ring-primary sm:text-sm sm:leading-6"
                                            isFocused={true}
                                            onChange={(e) => {
                                                const val = e.target.value.replace(/\D/g, '').slice(0, 10);
                                                setData('phone', val);
                                            }}
                                            placeholder="9876543210"
                                            maxLength="10"
                                            pattern="[0-9]{10}"
                                            title="Please enter exactly 10 digits"
                                            required
                                        />
                                    </div>
                                    <InputError message={errors.phone} className="mt-2" />
                                    {otpError && <div className="mt-2 text-sm text-red-600">{otpError}</div>}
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

                            <div className="flex items-center justify-between">
                                <label className="flex items-center">
                                    <Checkbox
                                        name="remember"
                                        checked={data.remember}
                                        onChange={(e) => setData('remember', e.target.checked)}
                                        className="rounded border-slate-300 text-primary focus:ring-primary"
                                    />
                                    <span className="ml-2 text-sm text-slate-600">Remember me</span>
                                </label>
                            </div>

                            <div>
                                {otpSent ? (
                                    <PrimaryButton className="flex w-full justify-center rounded-xl bg-primary px-3 py-3 text-sm font-semibold leading-6 text-white shadow-sm hover:bg-secondary transition-all duration-300 hover:scale-[1.02]" disabled={processing}>
                                        Verify & Sign in <ArrowRight className="ml-2 h-4 w-4" />
                                    </PrimaryButton>
                                ) : (
                                    <button
                                        type="button"
                                        onClick={sendOtp}
                                        disabled={sendingOtp || !data.phone || data.phone.length !== 10}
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
