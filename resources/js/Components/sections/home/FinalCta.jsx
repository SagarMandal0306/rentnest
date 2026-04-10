import { Link } from "@inertiajs/react";
import { ArrowRight, Phone } from "lucide-react";

export default function FinalCTA() {
    return (
        <section className="relative overflow-hidden py-10">
            {/* Background Gradient - White/Light */}
            <div className="absolute inset-0 bg-gradient-to-br from-white via-indigo-50/30 to-white opacity-90"></div>

            {/* Background Decor - Bubbles/Wind */}
            <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden">
                {/* Wind/Bubble Effects */}
                <div className="absolute top-10 left-10 w-32 h-32 bg-primary/10 rounded-full blur-2xl animate-float"></div>
                <div className="absolute bottom-20 right-20 w-40 h-40 bg-secondary/10 rounded-full blur-2xl animate-float-delayed"></div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 border border-primary/5 rounded-full animate-blob opacity-50"></div>
                <div className="absolute top-1/3 right-1/4 w-20 h-20 bg-gradient-to-br from-primary/20 to-transparent rounded-full blur-xl animate-wind-slow"></div>
            </div>

            <div className="relative mx-auto max-w-7xl px-6 text-center z-10">

                {/* Heading */}
                <h2 className="text-3xl font-extrabold text-dark sm:text-5xl tracking-tight">
                    Ready to Stay <span className="text-primary">Cool?</span>
                </h2>

                <p className="mt-6 text-lg text-gray-600 max-w-2xl mx-auto font-medium leading-relaxed">
                    Book your AC rental today and enjoy hassle-free
                    installation, zero maintenance stress, and flexible plans
                    across Odisha.
                </p>

                {/* Buttons */}
                <div className="mt-10 flex flex-wrap justify-center gap-6">

                    <Link
                        href={route("services")}
                        className="group relative inline-flex items-center gap-2 rounded-full bg-primary px-8 py-4 text-base font-bold text-white shadow-lg shadow-primary/30 transition-all duration-300 hover:scale-105 hover:shadow-primary/50 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
                    >
                        Book Your AC Now
                        <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                    </Link>

                    <a
                        href="tel:+919777049180"
                        className="group inline-flex items-center gap-2 rounded-full border-2 border-primary/10 bg-white px-8 py-4 text-base font-bold text-primary transition-all duration-300 hover:bg-primary/5 hover:border-primary/20 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
                    >
                        <Phone className="h-5 w-5" />
                        Call Us Today
                    </a>

                </div>

                {/* Trust Line */}
                <div className="mt-12 flex flex-wrap justify-center gap-x-8 gap-y-4 text-sm font-semibold text-gray-500">
                    <span className="flex items-center gap-2">
                        <span className="bg-primary/10 p-1 rounded-full"><div className="w-1.5 h-1.5 bg-primary rounded-full"></div></span>
                        Free Installation
                    </span>
                    <span className="flex items-center gap-2">
                        <span className="bg-primary/10 p-1 rounded-full"><div className="w-1.5 h-1.5 bg-primary rounded-full"></div></span>
                        Flexible Plans
                    </span>
                    <span className="flex items-center gap-2">
                        <span className="bg-primary/10 p-1 rounded-full"><div className="w-1.5 h-1.5 bg-primary rounded-full"></div></span>
                        Trusted Service
                    </span>
                </div>

            </div>
        </section>
    );
}
