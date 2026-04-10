import { Link } from "@inertiajs/react";
import { CheckCircle2, ArrowRight } from "lucide-react";

export default function WhoWeAre() {
    return (
        <section className="bg-slate-50 py-16 sm:py-20 relative overflow-hidden">
            {/* Decorative Background Pattern */}
            <div className="absolute top-0 left-0 w-full h-full opacity-30 pointer-events-none">
                <div className="absolute right-0 top-0 w-1/3 h-full bg-gradient-to-l from-cyan-50 to-transparent"></div>
            </div>

            <div className="mx-auto max-w-6xl px-6 lg:flex lg:items-center lg:gap-12">

                {/* LEFT IMAGE - Compact & Styled */}
                <div className="sm:w-5/12 relative mb-10 lg:mb-0 animate-fade-in-up">
                    <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-slate-200/50 group">
                        <img
                            src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=800&q=80"
                            alt="Rentnest Team"
                            className="w-full h-[250px] sm:h-[400px] object-cover object-center transform transition duration-700 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent mix-blend-multiply"></div>

                        {/* Floating Badge */}
                        <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-4 bg-white/95 backdrop-blur-md p-3 sm:p-4 rounded-xl shadow-lg border border-white/50">
                            <p className="text-slate-800 font-bold text-xs sm:text-sm">"Service with a Smile"</p>
                            <p className="text-slate-500 text-[10px] sm:text-xs mt-0.5">Rated 4.9/5 by 2000+ Customers</p>
                        </div>
                    </div>

                    {/* Decorative Elements */}
                    <div className="absolute -z-10 -top-4 -left-4 w-24 h-24 bg-cyan-100 rounded-full blur-xl animate-pulse"></div>
                    <div className="absolute -z-10 -bottom-4 -right-4 w-32 h-32 bg-indigo-100 rounded-full blur-xl animate-pulse animation-delay-2000"></div>
                </div>

                {/* RIGHT CONTENT - Clear & Concise */}
                <div className="lg:w-7/12 animate-fade-in-up animation-delay-300">
                    <div className="flex items-center gap-2 mb-4">
                        <span className="h-px w-8 bg-cyan-500"></span>
                        <h2 className="text-xs font-bold uppercase tracking-wider text-cyan-600">
                            Who We Are
                        </h2>
                    </div>

                    <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 font-display leading-tight mb-4">
                        Making Cooling <span className="text-cyan-600">Accessible</span> for Everyone.
                    </h3>

                    <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-6">
                        Rentnest was born from a simple belief: <strong className="text-slate-800 font-medium">Comfort is a necessity, not a luxury.</strong>
                        We bridge the gap between expensive appliances and affordable living by offering
                        premium ACs and Refrigerators on flexible rental plans.
                    </p>

                    <div className="grid sm:grid-cols-2 gap-y-3 gap-x-4 mb-8">
                        <div className="flex items-center gap-2 text-sm text-slate-700 font-medium">
                            <CheckCircle2 className="h-4 w-4 text-green-500 flex-shrink-0" />
                            <span>Zero Upfront Investment</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-slate-700 font-medium">
                            <CheckCircle2 className="h-4 w-4 text-green-500 flex-shrink-0" />
                            <span>Free Maintenance & Repairs</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-slate-700 font-medium">
                            <CheckCircle2 className="h-4 w-4 text-green-500 flex-shrink-0" />
                            <span>24Hr Installation Promise</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-slate-700 font-medium">
                            <CheckCircle2 className="h-4 w-4 text-green-500 flex-shrink-0" />
                            <span>Easy Upgrades & Returns</span>
                        </div>
                    </div>

                    <Link
                        href={route("services")}
                        className="inline-flex items-center gap-2 text-sm font-bold text-cyan-600 hover:text-cyan-700 group transition-colors"
                    >
                        Learn more about our vision
                        <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </Link>

                </div>

            </div>
        </section>
    );
}
