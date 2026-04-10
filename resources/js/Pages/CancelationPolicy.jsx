import MainLayout from "@/Layouts/MainLayout";
import { Head } from "@inertiajs/react";
import { XCircle, Clock, Truck, ShieldAlert } from "lucide-react";

export default function CancelationPolicy() {
    return (
        <MainLayout>
            <Head title="Cancellation Policy" />

            <section className="relative overflow-hidden bg-slate-50 py-16 sm:py-24">
                {/* Background Pattern */}
                <div className="absolute inset-0 -z-10 h-full w-full bg-white bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_70%,transparent_100%)]"></div>

                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <div className="mx-auto max-w-3xl">
                        <div className="text-center mb-16">
                            <h2 className="text-base font-semibold leading-7 text-cyan-600 uppercase tracking-wide">
                                Terms of Service
                            </h2>
                            <h1 className="text-4xl font-extrabold text-slate-900 sm:text-5xl font-display tracking-tight mt-2">
                                Cancellation Policy
                            </h1>
                            <p className="mt-4 text-lg leading-8 text-slate-600">
                                Understanding your options for cancelling orders and services.
                            </p>
                        </div>

                        <div className="space-y-12 bg-white p-8 sm:p-12 rounded-[2.5rem] shadow-xl shadow-slate-200/50 border border-slate-100">
                            
                            {/* Section 1 */}
                            <div className="flex gap-6">
                                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-cyan-100 text-cyan-600">
                                    <Clock className="h-6 w-6" />
                                </div>
                                <div className="space-y-4">
                                    <h3 className="text-xl font-bold text-slate-900">1. Before Installation</h3>
                                    <div className="space-y-3">
                                        <div className="flex items-start gap-3 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                                            <div className="h-2 w-2 rounded-full bg-cyan-500 mt-2 shrink-0" />
                                            <p className="text-slate-600 text-sm">
                                                Cancellations made <span className="font-bold text-slate-900">48 hours before</span> the scheduled installation will receive a <span className="text-emerald-600 font-bold">full refund</span> of the security deposit.
                                            </p>
                                        </div>
                                        <div className="flex items-start gap-3 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                                            <div className="h-2 w-2 rounded-full bg-amber-500 mt-2 shrink-0" />
                                            <p className="text-slate-600 text-sm">
                                                Cancellations made <span className="font-bold text-slate-900">within 24 hours</span> of the installation slot will incur a deduction of <span className="text-rose-600 font-bold">50% of the total advance</span>.
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Section 2 */}
                            <div className="flex gap-6">
                                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-rose-100 text-rose-600">
                                    <XCircle className="h-6 w-6" />
                                </div>
                                <div className="space-y-4">
                                    <h3 className="text-xl font-bold text-slate-900">2. After Installation (Early Termination)</h3>
                                    <p className="text-slate-600 leading-relaxed">
                                        If a customer wishes to terminate the contract before the minimum commitment period, the <span className="font-bold text-rose-600">security deposit will be forfeited</span>.
                                    </p>
                                </div>
                            </div>

                            {/* Section 3 */}
                            <div className="flex gap-6">
                                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-blue-100 text-blue-600">
                                    <Truck className="h-6 w-6" />
                                </div>
                                <div className="space-y-4">
                                    <h3 className="text-xl font-bold text-slate-900">3. Pickup Requests</h3>
                                    <div className="bg-blue-50 p-4 rounded-2xl border border-blue-100 flex items-start gap-3">
                                        <div className="bg-white p-1.5 rounded-lg shadow-sm">
                                            <Clock className="h-4 w-4 text-blue-500" />
                                        </div>
                                        <p className="text-sm text-slate-600">
                                            A <span className="font-bold text-slate-900">5 working day notice period</span> is required for all pickup requests.
                                        </p>
                                    </div>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>
            </section>
        </MainLayout>
    );
}