import { Wallet, Wrench, Calendar, RefreshCw } from 'lucide-react';

export default function WhyRent() {
    const features = [
        {
            title: "No Heavy Investment",
            description:
                "Avoid spending ₹40,000–₹60,000 on buying a new AC. Pay only for the months you need.",
            icon: <Wallet className="h-8 w-8 text-primary" />,
        },
        {
            title: "Hassle-free Installation & Maintenance",
            description:
                "One-time installation fee with zero periodic maintenance cost.",
            icon: <Wrench className="h-8 w-8 text-primary" />,
        },
        {
            title: "Flexible Rental Plans",
            description:
                "Choose from 3, 6, or 12-month plans based on your comfort needs.",
            icon: <Calendar className="h-8 w-8 text-primary" />,
        },
        {
            title: "Upgrade Anytime",
            description:
                "Easily switch to higher capacity models as your requirement.",
            icon: <RefreshCw className="h-8 w-8 text-primary" />,
        },
    ];

    return (
        <section className="bg-slate-50 py-24">
            <div className="mx-auto max-w-7xl px-6 text-center">

                {/* SECTION TITLE */}
                <h2 className="text-3xl font-extrabold font-display text-slate-900 sm:text-4xl tracking-tight">
                    Why Rent Instead of Buying?
                </h2>

                <p className="mt-4 text-lg text-slate-600 font-sans max-w-2xl mx-auto leading-relaxed">
                    Renting gives you flexibility, affordability, and zero maintenance stress —
                    the smarter way to stay cool in Odisha.
                </p>

                {/* FEATURE GRID */}
                <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
                    {features.map((feature, index) => (
                        <div
                            key={index}
                            className="group relative overflow-hidden rounded-3xl bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl border border-slate-100"
                        >
                            <div className="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-cyan-50 group-hover:bg-cyan-100 transition-colors duration-300 group-hover:scale-110">
                                {feature.icon}
                            </div>

                            <h3 className="text-xl font-bold font-display text-slate-900 mb-3">
                                {feature.title}
                            </h3>

                            <p className="text-slate-600 font-sans leading-relaxed">
                                {feature.description}
                            </p>

                            {/* Decorative bottom gradient */}
                            <div className="absolute bottom-0 left-0 h-1 w-full bg-gradient-to-r from-primary to-secondary scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
