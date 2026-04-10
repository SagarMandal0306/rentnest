import MainLayout from "@/Layouts/MainLayout";
import { Head } from "@inertiajs/react";
import { CreditCard, PackageX, AlertCircle, RefreshCcw } from "lucide-react";

export default function RefundPolicy() {
    return (
        <MainLayout>
            <Head title="Refund Policy" />

            <section className="relative overflow-hidden bg-slate-50 py-16 sm:py-24">
                {/* Background Pattern */}
                <div className="absolute inset-0 -z-10 h-full w-full bg-white bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_70%,transparent_100%)]"></div>

                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <div className="mx-auto max-w-3xl">
                        <div className="text-center mb-16">
                            <h2 className="text-base font-semibold leading-7 text-cyan-600 uppercase tracking-wide">
                                Transparency
                            </h2>
                            <h1 className="text-4xl font-extrabold text-slate-900 sm:text-5xl font-display tracking-tight mt-2">
                                Refund Policy
                            </h1>
                            <p className="mt-4 text-lg leading-8 text-slate-600">
                                Our commitment to fair and transparent refund procedures.
                            </p>
                        </div>

                        <div className="space-y-12 bg-white p-8 sm:p-12 rounded-[2.5rem] shadow-xl shadow-slate-200/50 border border-slate-100">
                            
                            {/* Section 1 */}
                            <div className="flex gap-6">
                                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-cyan-100 text-cyan-600">
                                    <CreditCard className="h-6 w-6" />
                                </div>
                                <div className="space-y-4">
                                    <h3 className="text-xl font-bold text-slate-900">1. Security Deposits</h3>
                                    <p className="text-slate-600 leading-relaxed">
                                        Refunds are processed via Bank Transfer or the Original Payment Method after the machine is picked up and inspected for "User-Inflicted Damage".
                                    </p>
                                    <div className="bg-rose-50 p-4 rounded-2xl border border-rose-100 flex items-start gap-3">
                                        <div className="bg-white p-1.5 rounded-lg shadow-sm">
                                            <AlertCircle className="h-4 w-4 text-rose-500" />
                                        </div>
                                        <p className="text-sm text-slate-600 italic">
                                            <span className="font-bold text-slate-900 block not-italic mb-1">Note:</span> 
                                            User-inflicted damage includes broken grills, dented body, or burnt PCB due to bypass.
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Section 2 */}
                            <div className="flex gap-6">
                                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-amber-100 text-amber-600">
                                    <PackageX className="h-6 w-6" />
                                </div>
                                <div className="space-y-4">
                                    <h3 className="text-xl font-bold text-slate-900">2. Non-Refundable Items</h3>
                                    <p className="text-slate-600 leading-relaxed">
                                        Certain charges are non-refundable once the service has been initiated:
                                    </p>
                                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                        {[
                                            "Installation charges",
                                            "Piping cost",
                                            "Stabilizer charges",
                                            "Logistics fees"
                                        ].map((item) => (
                                            <li key={item} className="flex items-center gap-2 text-sm text-slate-700 bg-slate-50 p-3 rounded-xl border border-slate-100">
                                                <div className="h-1.5 w-1.5 rounded-full bg-amber-500" />
                                                {item}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>

                            {/* Section 3 */}
                            <div className="flex gap-6">
                                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-600">
                                    <RefreshCcw className="h-6 w-6" />
                                </div>
                                <div className="space-y-4">
                                    <h3 className="text-xl font-bold text-slate-900">3. Processing Time</h3>
                                    <p className="text-slate-600 leading-relaxed">
                                        Once the inspection is complete and the refund is approved, it will be credited to your account within <span className="font-bold text-slate-900">5-7 working days</span>.
                                    </p>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>
            </section>
        </MainLayout>
    );
}