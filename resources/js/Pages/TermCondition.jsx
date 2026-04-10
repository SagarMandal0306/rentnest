import MainLayout from "@/Layouts/MainLayout";
import { Head } from "@inertiajs/react";
import { ShieldCheck, Calendar, Wallet, Hammer, UserCheck } from "lucide-react";

export default function TermCondition() {
    return (
        <MainLayout>
            <Head title="Terms & Conditions" />

            <section className="relative overflow-hidden bg-slate-50 py-16 sm:py-24">
                {/* Background Pattern */}
                <div className="absolute inset-0 -z-10 h-full w-full bg-white bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_70%,transparent_100%)]"></div>

                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <div className="mx-auto max-w-3xl">
                        <div className="text-center mb-16">
                            <h2 className="text-base font-semibold leading-7 text-cyan-600 uppercase tracking-wide">
                                Legal Information
                            </h2>
                            <h1 className="text-4xl font-extrabold text-slate-900 sm:text-5xl font-display tracking-tight mt-2">
                                Terms & Conditions
                            </h1>
                            <p className="mt-4 text-lg leading-8 text-slate-600">
                                Please read these terms carefully before using our services.
                            </p>
                        </div>

                        <div className="space-y-12 bg-white p-8 sm:p-12 rounded-[2.5rem] shadow-xl shadow-slate-200/50 border border-slate-100">
                            
                            {/* Section 1 */}
                            <div className="flex gap-6">
                                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-cyan-100 text-cyan-600">
                                    <Calendar className="h-6 w-6" />
                                </div>
                                <div className="space-y-4">
                                    <h3 className="text-xl font-bold text-slate-900">1. Rental Period & Eligibility</h3>
                                    <p className="text-slate-600 leading-relaxed">
                                        The rental period begins from the date of installation and continues for the duration specified in the service agreement.
                                    </p>
                                    <p className="text-slate-600 leading-relaxed">
                                        Customers must provide a valid government-issued ID and proof of address at the time of booking.
                                    </p>
                                    <p className="font-semibold text-slate-900 border-l-4 border-cyan-500 pl-4 py-1 bg-cyan-50/50 rounded-r-lg">
                                        The minimum rental commitment is 3 months.
                                    </p>
                                </div>
                            </div>

                            {/* Section 2 */}
                            <div className="flex gap-6">
                                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-purple-100 text-purple-600">
                                    <Wallet className="h-6 w-6" />
                                </div>
                                <div className="space-y-4">
                                    <h3 className="text-xl font-bold text-slate-900">2. Security Deposit</h3>
                                    <p className="text-slate-600 leading-relaxed">
                                        A refundable security deposit needs to be deposited as per the selected plan.
                                    </p>
                                    <p className="text-slate-600 leading-relaxed">
                                        This deposit will be refunded within 5 working days of the unit's return, subject to a damage inspection.
                                    </p>
                                </div>
                            </div>

                            {/* Section 3 */}
                            <div className="flex gap-6">
                                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-600">
                                    <Hammer className="h-6 w-6" />
                                </div>
                                <div className="space-y-4">
                                    <h3 className="text-xl font-bold text-slate-900">3. Installation & Maintenance</h3>
                                    <p className="text-slate-600 leading-relaxed">
                                        Standard installation is chargeable and maintenance service is included in the rental plan.
                                    </p>
                                    <p className="text-slate-600 leading-relaxed">
                                        Any structural modifications required for installation (e.g., drilling, specialized wiring) must be approved by the property owner.
                                    </p>
                                    <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 flex items-start gap-3">
                                        <div className="bg-white p-1.5 rounded-lg shadow-sm">
                                            <ShieldCheck className="h-4 w-4 text-emerald-500" />
                                        </div>
                                        <p className="text-sm text-slate-600 italic">
                                            <span className="font-bold text-slate-900 block not-italic mb-1">Tip:</span> 
                                            The customer is advised to clean the air filters every 15 days to ensure optimal performance.
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Section 4 */}
                            <div className="flex gap-6">
                                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-blue-100 text-blue-600">
                                    <UserCheck className="h-6 w-6" />
                                </div>
                                <div className="space-y-4">
                                    <h3 className="text-xl font-bold text-slate-900">4. Usage & Liability</h3>
                                    <p className="text-slate-600 leading-relaxed">
                                        The equipment is for personal/office use only and cannot be sub-let or moved to a different address without prior written consent.
                                    </p>
                                    <p className="text-slate-600 leading-relaxed">
                                        The service provider is not liable for any electrical fluctuations or damages caused by faulty external wiring at the customer's premises.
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