import React, { useState } from 'react';
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import { Head, Link, useForm } from '@inertiajs/react';
import { ArrowRight, Lock, Mail, Eye, EyeOff } from 'lucide-react';

export default function Login({ status }) {
    const [showPassword, setShowPassword] = useState(false);
    const { data, setData, post, processing, errors, reset } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('admin.login'), {
            onFinish: () => reset('password'),
        });
    };

    return (
        <>
            <Head title="Admin Login" />

            <div className="flex min-h-screen items-center justify-center bg-slate-50 p-6">
                <div className="w-full max-w-md">
                    {/* Branding */}
                    <div className="text-center mb-10">
                        <Link href="/" className="inline-flex items-center gap-3 mb-4 group">
                            <span className="sr-only">Rentnest</span>
                            <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white shadow-lg ring-1 ring-slate-200 transition-transform duration-300 group-hover:scale-105 overflow-hidden">
                                <img
                                    src="/images/logo.png"
                                    alt="Rentnest logo"
                                    className="h-12 w-12 object-contain"
                                />
                            </span>
                            <span className="flex flex-col text-left">
                                <span className="font-display text-2xl font-bold leading-none bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                                    Rentnest
                                </span>
                                <span className="mt-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-500">
                                    Admin Console
                                </span>
                            </span>
                        </Link>
                        <h1 className="text-3xl font-bold tracking-tight text-slate-900 font-display">Admin Portal</h1>
                        <p className="mt-2 text-slate-500">Secure access for Rentnest management</p>
                    </div>

                    <div className="bg-white rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100 p-8 sm:p-10">
                        {status && (
                            <div className="mb-6 rounded-xl bg-emerald-50 p-4 text-sm font-medium text-emerald-600 border border-emerald-100">
                                {status}
                            </div>
                        )}

                        <form onSubmit={submit} className="space-y-6">
                            <div>
                                <InputLabel htmlFor="email" value="Admin Email" />
                                <div className="relative mt-2">
                                    <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4">
                                        <Mail className="h-5 w-5 text-slate-400" aria-hidden="true" />
                                    </div>
                                    <TextInput
                                        id="email"
                                        type="email"
                                        name="email"
                                        value={data.email}
                                        className="block w-full rounded-2xl border-slate-200 py-3 pl-11 text-slate-900 focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                                        autoComplete="username"
                                        isFocused={true}
                                        onChange={(e) => setData('email', e.target.value)}
                                        placeholder="admin@rentnest.com"
                                    />
                                </div>
                                <InputError message={errors.email} className="mt-2" />
                            </div>

                            <div>
                                <div className="flex items-center justify-between">
                                    <InputLabel htmlFor="password" value="Password" />
                                </div>
                                <div className="relative mt-2">
                                    <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4">
                                        <Lock className="h-5 w-5 text-slate-400" aria-hidden="true" />
                                    </div>
                                    <TextInput
                                        id="password"
                                        type={showPassword ? 'text' : 'password'}
                                        name="password"
                                        value={data.password}
                                        className="block w-full rounded-2xl border-slate-200 py-3 pl-11 pr-11 text-slate-900 focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                                        autoComplete="current-password"
                                        onChange={(e) => setData('password', e.target.value)}
                                        placeholder="••••••••"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute inset-y-0 right-0 flex items-center pr-4 text-slate-400 hover:text-slate-600 focus:outline-none transition-colors"
                                        aria-label={showPassword ? 'Hide password' : 'Show password'}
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

                            <div className="flex items-center">
                                <label className="flex items-center">
                                    <input
                                        type="checkbox"
                                        name="remember"
                                        checked={data.remember}
                                        onChange={(e) => setData('remember', e.target.checked)}
                                        className="rounded-lg border-slate-200 text-primary shadow-sm focus:ring-primary/20 h-5 w-5"
                                    />
                                    <span className="ml-3 text-sm font-medium text-slate-600">Keep me logged in</span>
                                </label>
                            </div>

                            <PrimaryButton
                                className="w-full justify-center rounded-2xl bg-primary py-4 text-sm font-bold shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30 active:scale-[0.98] transition-all"
                                disabled={processing}
                            >
                                Sign In to Console <ArrowRight className="ml-2 h-4 w-4" />
                            </PrimaryButton>
                        </form>

                    </div>

                    <div className="mt-10 text-center">
                        <Link href="/" className="text-sm font-medium text-slate-400 hover:text-slate-600 transition-colors flex items-center justify-center gap-2">
                            <span>← Back to main site</span>
                        </Link>
                    </div>
                </div>
            </div>
        </>
    );
}
