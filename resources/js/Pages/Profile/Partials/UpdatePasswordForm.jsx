import React, { useRef, useState } from 'react';
import { useForm } from '@inertiajs/react';
import { Lock, Save, AlertCircle, CheckCircle2, Eye, EyeOff } from 'lucide-react';

export default function UpdatePasswordForm() {
    const [showCurrentPassword, setShowCurrentPassword] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const passwordInput = useRef();
    const currentPasswordInput = useRef();

    const { data, setData, put, errors, reset, processing, recentlySuccessful } = useForm({
        current_password: '',
        password: '',
        password_confirmation: '',
    });

    const updatePassword = (e) => {
        e.preventDefault();

        put(route('password.update'), {
            preserveScroll: true,
            onSuccess: () => reset(),
            onError: (errors) => {
                if (errors.password) {
                    reset('password', 'password_confirmation');
                    passwordInput.current.focus();
                }

                if (errors.current_password) {
                    reset('current_password');
                    currentPasswordInput.current.focus();
                }
            },
        });
    };

    return (
        <section className="max-w-xl">
            <header>
                <h2 className="text-lg font-semibold text-slate-900 flex items-center gap-2">
                    <Lock className="w-5 h-5 text-cyan-500" />
                    Update Password
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                    Ensure your account is using a long, random password to stay secure.
                </p>
            </header>

            <form onSubmit={updatePassword} className="mt-6 space-y-6">
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1" htmlFor="current_password">
                        Current Password
                    </label>
                    <div className="relative mt-1">
                        <input
                            id="current_password"
                            ref={currentPasswordInput}
                            value={data.current_password}
                            onChange={(e) => setData('current_password', e.target.value)}
                            type={showCurrentPassword ? 'text' : 'password'}
                            className={`block w-full rounded-xl border-slate-200 shadow-sm focus:border-cyan-500 focus:ring-cyan-500 sm:text-sm transition-all pr-10 ${errors.current_password ? 'border-red-300 ring-red-300' : ''}`}
                            autoComplete="current-password"
                        />
                        <button
                            type="button"
                            onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                            className="absolute inset-y-0 right-0 flex items-center pr-3 text-slate-400 hover:text-slate-600 focus:outline-none transition-colors"
                        >
                            {showCurrentPassword ? (
                                <EyeOff className="h-4 w-4" aria-hidden="true" />
                            ) : (
                                <Eye className="h-4 w-4" aria-hidden="true" />
                            )}
                        </button>
                    </div>
                    {errors.current_password && (
                        <p className="mt-2 text-sm text-red-600 flex items-center gap-1">
                            <AlertCircle className="w-4 h-4" />
                            {errors.current_password}
                        </p>
                    )}
                </div>

                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1" htmlFor="password">
                        New Password
                    </label>
                    <div className="relative mt-1">
                        <input
                            id="password"
                            ref={passwordInput}
                            value={data.password}
                            onChange={(e) => setData('password', e.target.value)}
                            type={showPassword ? 'text' : 'password'}
                            className={`block w-full rounded-xl border-slate-200 shadow-sm focus:border-cyan-500 focus:ring-cyan-500 sm:text-sm transition-all pr-10 ${errors.password ? 'border-red-300 ring-red-300' : ''}`}
                            autoComplete="new-password"
                        />
                        <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute inset-y-0 right-0 flex items-center pr-3 text-slate-400 hover:text-slate-600 focus:outline-none transition-colors"
                        >
                            {showPassword ? (
                                <EyeOff className="h-4 w-4" aria-hidden="true" />
                            ) : (
                                <Eye className="h-4 w-4" aria-hidden="true" />
                            )}
                        </button>
                    </div>
                    {errors.password && (
                        <p className="mt-2 text-sm text-red-600 flex items-center gap-1">
                            <AlertCircle className="w-4 h-4" />
                            {errors.password}
                        </p>
                    )}
                </div>

                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1" htmlFor="password_confirmation">
                        Confirm Password
                    </label>
                    <div className="relative mt-1">
                        <input
                            id="password_confirmation"
                            value={data.password_confirmation}
                            onChange={(e) => setData('password_confirmation', e.target.value)}
                            type={showConfirmPassword ? 'text' : 'password'}
                            className={`block w-full rounded-xl border-slate-200 shadow-sm focus:border-cyan-500 focus:ring-cyan-500 sm:text-sm transition-all pr-10 ${errors.password_confirmation ? 'border-red-300 ring-red-300' : ''}`}
                            autoComplete="new-password"
                        />
                        <button
                            type="button"
                            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                            className="absolute inset-y-0 right-0 flex items-center pr-3 text-slate-400 hover:text-slate-600 focus:outline-none transition-colors"
                        >
                            {showConfirmPassword ? (
                                <EyeOff className="h-4 w-4" aria-hidden="true" />
                            ) : (
                                <Eye className="h-4 w-4" aria-hidden="true" />
                            )}
                        </button>
                    </div>
                    {errors.password_confirmation && (
                        <p className="mt-2 text-sm text-red-600 flex items-center gap-1">
                            <AlertCircle className="w-4 h-4" />
                            {errors.password_confirmation}
                        </p>
                    )}
                </div>

                <div className="flex items-center gap-4 pt-2">
                    <button
                        type="submit"
                        disabled={processing}
                        className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-6 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-slate-900 focus:ring-offset-2 disabled:opacity-50 transition-all border border-slate-900"
                    >
                        {processing ? 'Saving...' : (
                            <>
                                <Save className="w-4 h-4" />
                                Update Password
                            </>
                        )}
                    </button>

                    {recentlySuccessful && (
                        <p className="text-sm text-green-600 font-medium flex items-center gap-1.5 animate-in fade-in slide-in-from-left-2">
                            <CheckCircle2 className="w-4 h-4" />
                            Saved successfully.
                        </p>
                    )}
                </div>
            </form>
        </section>
    );
}
