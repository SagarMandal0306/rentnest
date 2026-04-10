import MainLayout from "@/Layouts/MainLayout";
import { Head } from "@inertiajs/react";
import { ShieldCheck, Eye, Lock, FileText, Globe } from "lucide-react";

export default function PrivacyPolicy() {
    return (
        <MainLayout>
            <Head title="Privacy Policy" />

            <section className="relative overflow-hidden bg-slate-50 py-16 sm:py-24">
                {/* Background Pattern */}
                <div className="absolute inset-0 -z-10 h-full w-full bg-white bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_70%,transparent_100%)]"></div>

                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <div className="mx-auto max-w-3xl">
                        <div className="text-center mb-16">
                            <h2 className="text-base font-semibold leading-7 text-cyan-600 uppercase tracking-wide">
                                Your Privacy Matters
                            </h2>
                            <h1 className="text-4xl font-extrabold text-slate-900 sm:text-5xl font-display tracking-tight mt-2">
                                Privacy Policy
                            </h1>
                            <p className="mt-4 text-lg leading-8 text-slate-600">
                                How we collect, use, and protect your personal information.
                            </p>
                        </div>

                        <div className="space-y-12 bg-white p-8 sm:p-12 rounded-[2.5rem] shadow-xl shadow-slate-200/50 border border-slate-100">
                            
                            {/* Section 1 */}
                            <div className="flex gap-6">
                                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-cyan-100 text-cyan-600">
                                    <Eye className="h-6 w-6" />
                                </div>
                                <div className="space-y-4">
                                    <h3 className="text-xl font-bold text-slate-900">1. Information We Collect</h3>
                                    <p className="text-slate-600 leading-relaxed">
                                        We collect information you provide directly to us, such as when you create an account, make a booking, or contact support. This includes:
                                    </p>
                                    <ul className="space-y-2">
                                        {[
                                            "Name and contact information",
                                            "Government-issued ID and address proof",
                                            "Payment information",
                                            "Service and maintenance history"
                                        ].map((item) => (
                                            <li key={item} className="flex items-center gap-3 text-sm text-slate-600">
                                                <ShieldCheck className="h-4 w-4 text-cyan-500" />
                                                {item}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>

                            {/* Section 2 */}
                            <div className="flex gap-6">
                                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-blue-100 text-blue-600">
                                    <Globe className="h-6 w-6" />
                                </div>
                                <div className="space-y-4">
                                    <h3 className="text-xl font-bold text-slate-900">2. How We Use Information</h3>
                                    <p className="text-slate-600 leading-relaxed">
                                        We use the collected information to:
                                    </p>
                                    <ul className="space-y-2">
                                        {[
                                            "Process your rental requests and payments",
                                            "Coordinate installation and maintenance",
                                            "Verify your identity (KYC process)",
                                            "Communicate important service updates"
                                        ].map((item) => (
                                            <li key={item} className="flex items-center gap-3 text-sm text-slate-600">
                                                <div className="h-1.5 w-1.5 rounded-full bg-blue-500" />
                                                {item}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>

                            {/* Section 3 */}
                            <div className="flex gap-6">
                                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-indigo-100 text-indigo-600">
                                    <Lock className="h-6 w-6" />
                                </div>
                                <div className="space-y-4">
                                    <h3 className="text-xl font-bold text-slate-900">3. Data Security</h3>
                                    <p className="text-slate-600 leading-relaxed">
                                        We implement advanced security measures to protect your data. Your identification documents are stored securely and only accessible to authorized personnel for verification purposes.
                                    </p>
                                    <div className="bg-indigo-50 p-4 rounded-2xl border border-indigo-100 flex items-start gap-3">
                                        <Lock className="h-5 w-5 text-indigo-500 shrink-0 mt-0.5" />
                                        <p className="text-sm text-slate-700 italic">
                                            We do not sell your personal data to third parties.
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Section 4 */}
                            <div className="flex gap-6">
                                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-slate-100 text-slate-600">
                                    <FileText className="h-6 w-6" />
                                </div>
                                <div className="space-y-4">
                                    <h3 className="text-xl font-bold text-slate-900">4. Your Rights</h3>
                                    <p className="text-slate-600 leading-relaxed">
                                        You have the right to access, update, or request deletion of your personal information at any time by contacting our support team.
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
