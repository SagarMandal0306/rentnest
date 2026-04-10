import { useState } from 'react';
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import MainLayout from '@/Layouts/MainLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import { ArrowRight, Lock, Mail, Eye, EyeOff } from 'lucide-react';

export default function ResetPassword({ token, email }) {
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    
    const { data, setData, post, processing, errors, reset } = useForm({
        token: token,
        email: email,
        password: '',
        password_confirmation: '',
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('password.store'), {
            onFinish: () => reset('password', 'password_confirmation'),
        });
    };

    return (
        <>
            <Head title="Reset Password" />

            <div className="flex min-h-screen">
                {/* Left Side - Visuals & Branding */}
                <div className="hidden sm:flex w-1/2 relative bg-dark items-center justify-center overflow-hidden">
                    <div className="absolute inset-0 z-0">
                        <div className="absolute top-0 -left-1/4 w-full h-full bg-gradient-to-br from-primary/30 to-secondary/30 rounded-full blur-3xl animate-blob"></div>
                        <div className="absolute bottom-0 -right-1/4 w-full h-full bg-gradient-to-tl from-secondary/30 to-primary/30 rounded-full blur-3xl animate-blob animation-delay-2000"></div>
                        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
                    </div>

                    <div className="relative z-10 p-12 text-white max-w-sm">
                        <h2 className="text-4xl font-bold font-display mb-6 leading-tight">
                            Secure Your New Credentials.
                        </h2>
                        <p className="text-sm text-slate-300 leading-relaxed mb-8">
                            Please choose a strong, unique password to ensure your account remains protected.
                        </p>
                        
                        <div className="flex items-center gap-4 bg-white/10 backdrop-blur-md p-4 rounded-xl border border-white/10">
                            <div className="flex items-center justify-center h-10 w-10 rounded-full bg-primary/20">
                                <Lock className="h-5 w-5 text-primary" />
                            </div>
                            <p className="text-sm font-medium">Encryption standard: AES-256</p>
                        </div>
                    </div>
                </div>

                {/* Right Side - Form */}
                <div className="w-full sm:w-1/2 bg-white flex items-center justify-center p-8 sm:p-16">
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

                            <h2 className="text-3xl font-bold tracking-tight text-dark font-display">Reset your password</h2>
                            <p className="mt-2 text-sm text-slate-600">
                                Enter your email and new password details below.
                            </p>
                        </div>

                        <form onSubmit={submit} className="mt-8 space-y-6">
                            <div className="space-y-5">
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
                                        />
                                    </div>
                                    <InputError message={errors.email} className="mt-2" />
                                </div>

                                <div>
                                    <InputLabel htmlFor="password" value="New Password" />
                                    <div className="relative mt-2">
                                        <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                                            <Lock className="h-5 w-5 text-slate-400" aria-hidden="true" />
                                        </div>
                                        <TextInput
                                            id="password"
                                            type={showPassword ? 'text' : 'password'}
                                            name="password"
                                            value={data.password}
                                            className="block w-full rounded-xl border-0 py-2.5 pl-10 pr-10 text-slate-900 shadow-sm ring-1 ring-inset ring-slate-300 placeholder:text-slate-400 focus:ring-2 focus:ring-inset focus:ring-primary sm:text-sm sm:leading-6"
                                            autoComplete="new-password"
                                            isFocused={true}
                                            onChange={(e) => setData('password', e.target.value)}
                                            required
                                            placeholder="••••••••"
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setShowPassword(!showPassword)}
                                            className="absolute inset-y-0 right-0 flex items-center pr-3 text-slate-400 hover:text-slate-600 focus:outline-none transition-colors"
                                        >
                                            {showPassword ? (
                                                <EyeOff className="h-5 w-5" aria-hidden="true" />
                                            ) : (
                                                <Eye className="h-5 w-5" aria-hidden="true" />
                                            )}
                                        </button>
                                    </div>
                                    <InputError message={errors.password} className="mt-2" />
                                </div>

                                <div>
                                    <InputLabel htmlFor="password_confirmation" value="Confirm New Password" />
                                    <div className="relative mt-2">
                                        <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                                            <Lock className="h-5 w-5 text-slate-400" aria-hidden="true" />
                                        </div>
                                        <TextInput
                                            id="password_confirmation"
                                            type={showConfirmPassword ? 'text' : 'password'}
                                            name="password_confirmation"
                                            value={data.password_confirmation}
                                            className="block w-full rounded-xl border-0 py-2.5 pl-10 pr-10 text-slate-900 shadow-sm ring-1 ring-inset ring-slate-300 placeholder:text-slate-400 focus:ring-2 focus:ring-inset focus:ring-primary sm:text-sm sm:leading-6"
                                            autoComplete="new-password"
                                            onChange={(e) => setData('password_confirmation', e.target.value)}
                                            required
                                            placeholder="••••••••"
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                            className="absolute inset-y-0 right-0 flex items-center pr-3 text-slate-400 hover:text-slate-600 focus:outline-none transition-colors"
                                        >
                                            {showConfirmPassword ? (
                                                <EyeOff className="h-5 w-5" aria-hidden="true" />
                                            ) : (
                                                <Eye className="h-5 w-5" aria-hidden="true" />
                                            )}
                                        </button>
                                    </div>
                                    <InputError message={errors.password_confirmation} className="mt-2" />
                                </div>
                            </div>

                            <div>
                                <PrimaryButton className="flex w-full justify-center rounded-xl bg-primary px-3 py-3 text-sm font-semibold leading-6 text-white shadow-sm hover:bg-secondary transition-all duration-300 hover:scale-[1.02]" disabled={processing}>
                                    Reset Password <ArrowRight className="ml-2 h-4 w-4" />
                                </PrimaryButton>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </>
    );
}
