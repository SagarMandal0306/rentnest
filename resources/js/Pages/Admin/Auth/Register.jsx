import React from 'react';
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import { Head, Link, useForm } from '@inertiajs/react';
import { ArrowRight, Lock, Mail, User, Phone, ShieldPlus } from 'lucide-react';

export default function Register() {
    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        email: '',
        phone: '',
        password: '',
        password_confirmation: '',
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('admin.register'), {
            onFinish: () => reset('password', 'password_confirmation'),
        });
    };

    return (
        <>
            <Head title="Admin Registration" />

            <div className="flex min-h-screen items-center justify-center bg-slate-50 p-6">
                <div className="w-full max-w-xl">
                    {/* Branding */}
                    <div className="text-center mb-10">
                        <div className="inline-flex items-center justify-center p-3 rounded-2xl bg-primary shadow-xl shadow-primary/20 mb-4">
                            <ShieldPlus className="h-8 w-8 text-white" />
                        </div>
                        <h1 className="text-3xl font-bold tracking-tight text-slate-900 font-display">Join Admin Team</h1>
                        <p className="mt-2 text-slate-500">Create a management account for rentnest</p>
                    </div>

                    <div className="bg-white rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100 p-8 sm:p-10">
                        <form onSubmit={submit} className="space-y-6">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                <div className="sm:col-span-2">
                                    <InputLabel htmlFor="name" value="Full Name" />
                                    <div className="relative mt-2">
                                        <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4">
                                            <User className="h-5 w-5 text-slate-400" />
                                        </div>
                                        <TextInput
                                            id="name"
                                            name="name"
                                            value={data.name}
                                            className="block w-full rounded-2xl border-slate-200 py-3 pl-11 text-slate-900 focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                                            autoComplete="name"
                                            isFocused={true}
                                            onChange={(e) => setData('name', e.target.value)}
                                            required
                                            placeholder="John Doe"
                                        />
                                    </div>
                                    <InputError message={errors.name} className="mt-2" />
                                </div>

                                <div>
                                    <InputLabel htmlFor="email" value="Email Address" />
                                    <div className="relative mt-2">
                                        <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4">
                                            <Mail className="h-5 w-5 text-slate-400" />
                                        </div>
                                        <TextInput
                                            id="email"
                                            type="email"
                                            name="email"
                                            value={data.email}
                                            className="block w-full rounded-2xl border-slate-200 py-3 pl-11 text-slate-900 focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                                            autoComplete="username"
                                            onChange={(e) => setData('email', e.target.value)}
                                            required
                                            placeholder="admin@example.com"
                                        />
                                    </div>
                                    <InputError message={errors.email} className="mt-2" />
                                </div>

                                <div>
                                    <InputLabel htmlFor="phone" value="Phone Number" />
                                    <div className="relative mt-2">
                                        <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4">
                                            <Phone className="h-5 w-5 text-slate-400" />
                                        </div>
                                        <TextInput
                                            id="phone"
                                            type="tel"
                                            name="phone"
                                            value={data.phone}
                                            className="block w-full rounded-2xl border-slate-200 py-3 pl-11 text-slate-900 focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                                            onChange={(e) => setData('phone', e.target.value)}
                                            required
                                            placeholder="+91 98765 43210"
                                        />
                                    </div>
                                    <InputError message={errors.phone} className="mt-2" />
                                </div>

                                <div>
                                    <InputLabel htmlFor="password" value="Password" />
                                    <div className="relative mt-2">
                                        <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4">
                                            <Lock className="h-5 w-5 text-slate-400" />
                                        </div>
                                        <TextInput
                                            id="password"
                                            type="password"
                                            name="password"
                                            value={data.password}
                                            className="block w-full rounded-2xl border-slate-200 py-3 pl-11 text-slate-900 focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                                            autoComplete="new-password"
                                            onChange={(e) => setData('password', e.target.value)}
                                            required
                                            placeholder="••••••••"
                                        />
                                    </div>
                                    <InputError message={errors.password} className="mt-2" />
                                </div>

                                <div>
                                    <InputLabel htmlFor="password_confirmation" value="Confirm Password" />
                                    <div className="relative mt-2">
                                        <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4">
                                            <Lock className="h-5 w-5 text-slate-400" />
                                        </div>
                                        <TextInput
                                            id="password_confirmation"
                                            type="password"
                                            name="password_confirmation"
                                            value={data.password_confirmation}
                                            className="block w-full rounded-2xl border-slate-200 py-3 pl-11 text-slate-900 focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                                            autoComplete="new-password"
                                            onChange={(e) => setData('password_confirmation', e.target.value)}
                                            required
                                            placeholder="••••••••"
                                        />
                                    </div>
                                    <InputError message={errors.password_confirmation} className="mt-2" />
                                </div>
                            </div>

                            <div className="pt-2">
                                <PrimaryButton
                                    className="w-full justify-center rounded-2xl bg-primary py-4 text-sm font-bold shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30 active:scale-[0.98] transition-all"
                                    disabled={processing}
                                >
                                    Create Admin Account <ArrowRight className="ml-2 h-4 w-4" />
                                </PrimaryButton>
                            </div>
                        </form>

                        <div className="mt-8 pt-8 border-t border-slate-50 text-center">
                            <p className="text-sm text-slate-500">
                                Already have an admin account?{' '}
                                <Link href={route('admin.login')} className="font-bold text-primary hover:text-primary/80 transition-colors">
                                    Login here
                                </Link>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
