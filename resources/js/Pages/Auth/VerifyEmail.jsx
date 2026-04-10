import PrimaryButton from '@/Components/PrimaryButton';
import MainLayout from '@/Layouts/MainLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import { Mail, LogOut, ArrowRight, CheckCircle2 } from 'lucide-react';

export default function VerifyEmail({ status }) {
    const { post, processing } = useForm({});

    const submit = (e) => {
        e.preventDefault();
        post(route('verification.send'));
    };

    return (
        <>
            <Head title="Email Verification" />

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
                            Almost There!
                        </h2>
                        <p className="text-sm text-slate-300 leading-relaxed mb-8">
                            We've sent a verification link to your email. Please check your inbox (and spam folder) to activate your account.
                        </p>
                        
                        <div className="flex items-center gap-4 bg-white/10 backdrop-blur-md p-4 rounded-xl border border-white/10">
                            <div className="flex items-center justify-center h-10 w-10 rounded-full bg-primary/20">
                                <Mail className="h-5 w-5 text-primary" />
                            </div>
                            <p className="text-sm font-medium">Verify to unlock all features</p>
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

                            <h2 className="text-3xl font-bold tracking-tight text-dark font-display">Verify your email</h2>
                            <p className="mt-2 text-sm text-slate-600">
                                Thanks for signing up! Before getting started, please verify your email address.
                            </p>
                        </div>

                        {status === 'verification-link-sent' && (
                            <div className="mb-4 rounded-xl bg-emerald-50 p-4 text-sm font-medium text-emerald-600 border border-emerald-100 flex items-center gap-2 animate-in fade-in slide-in-from-top-2">
                                <CheckCircle2 className="h-5 w-5" />
                                A new verification link has been sent to your email.
                            </div>
                        )}

                        <form onSubmit={submit} className="mt-8 space-y-6">
                            <div className="space-y-4">
                                <PrimaryButton 
                                    className="flex w-full justify-center rounded-xl bg-primary px-3 py-3 text-sm font-semibold leading-6 text-white shadow-sm hover:bg-secondary transition-all duration-300 hover:scale-[1.02]" 
                                    disabled={processing}
                                >
                                    Resend Verification Email
                                    <ArrowRight className="ml-2 h-4 w-4" />
                                </PrimaryButton>

                                <Link
                                    href={route('logout')}
                                    method="post"
                                    as="button"
                                    className="flex items-center justify-center gap-2 w-full text-sm font-semibold text-slate-500 hover:text-rose-600 transition-colors"
                                >
                                    <LogOut className="h-4 w-4" />
                                    Log Out
                                </Link>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </>
    );
}
