import { Link } from "@inertiajs/react";
import { CheckCircle2, Calendar, Zap, ShieldCheck } from "lucide-react";

export default function RentalPlans() {
    const plans = [
        {
            duration: "3 Months",
            subtitle: "Summer Relief",
            price: "₹1,699",
            period: "/ month",
            features: [
                "Free Installation",
                "Maintenance Included",
                "Flexible Exit Option",
            ],
            highlight: false,
            icon: Zap,
        },
        {
            duration: "6 Months",
            subtitle: "Extended Comfort",
            price: "₹1,599",
            period: "/ month",
            features: [
                "Free Installation",
                "Priority Maintenance",
                "Cost-Effective Mid-Term",
            ],
            highlight: false,
            icon: Calendar,
        },
        {
            duration: "12 Months",
            subtitle: "Best Value Plan",
            price: "₹1,499",
            period: "/ month",
            features: [
                "Lowest Monthly Cost",
                "Free Installation & Service",
                "Best for Long-Term Use",
            ],
            highlight: true,
            highlightText: "Most Popular",
            icon: ShieldCheck,
        },
    ];

    return (
        <section className="relative overflow-hidden bg-slate-50 py-10 sm:py-10">
            {/* Background Decor */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl pointer-events-none">
                <div className="absolute top-40 right-20 w-80 h-80 bg-primary/10 rounded-full blur-3xl mix-blend-multiply animate-blob animation-delay-2000"></div>
                <div className="absolute bottom-20 left-20 w-80 h-80 bg-secondary/10 rounded-full blur-3xl mix-blend-multiply animate-blob"></div>
            </div>

            <div className="relative mx-auto max-w-7xl px-6 lg:px-8">

                {/* Section Title */}
                <div className="mx-auto max-w-2xl text-center mb-16">
                    <h2 className="text-base font-semibold leading-7 text-primary uppercase tracking-wide">
                        Flexible Tenure
                    </h2>
                    <p className="text-3xl font-extrabold text-slate-900 sm:text-4xl font-display tracking-tight">
                        Choose Your Rental Plan
                    </p>
                    <p className="mt-6 text-lg leading-8 text-gray-600">
                        Select a duration that fits your needs. Upgrade or extend anytime.
                    </p>
                </div>

                {/* Plans Grid */}
                <div className="mx-auto grid max-w-lg grid-cols-1 gap-8 lg:max-w-none lg:grid-cols-3">

                    {plans.map((plan, index) => {
                        const Icon = plan.icon;
                        return (
                            <div
                                key={index}
                                className={`flex flex-col justify-between rounded-3xl bg-white p-8 shadow-xl ring-1 ring-gray-200 xl:p-10 transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 group relative overflow-hidden
                                ${plan.highlight ? "ring-2 ring-primary scale-105 z-10" : ""}`}
                            >

                                {plan.highlight && (
                                    <div className="absolute top-0 right-0 -mt-2 -mr-2 bg-gradient-to-r from-primary to-secondary text-white text-xs font-bold px-4 py-2 rounded-bl-xl shadow-lg z-20">
                                        {plan.highlightText}
                                    </div>
                                )}

                                <div>
                                    <div className="flex items-center justify-between gap-x-4">
                                        <h3 className="text-xl font-bold leading-8 text-gray-900">
                                            {plan.duration}
                                        </h3>
                                        <div className={`rounded-lg p-2 ring-1 ring-inset ${plan.highlight ? 'bg-primary/10 ring-primary/20' : 'bg-gray-50 ring-gray-100'}`}>
                                            <Icon className={`h-6 w-6 ${plan.highlight ? 'text-primary' : 'text-gray-500'}`} />
                                        </div>
                                    </div>

                                    <p className="mt-4 text-sm leading-6 text-gray-500">
                                        {plan.subtitle}
                                    </p>

                                    {/* Price */}
                                    <p className="mt-6 flex items-baseline gap-x-1">
                                        <span className="text-4xl font-bold tracking-tight text-gray-900">{plan.price}</span>
                                        <span className="text-sm font-semibold leading-6 text-gray-600">{plan.period}</span>
                                    </p>

                                    <ul className="mt-8 space-y-3 text-sm leading-6 text-gray-600">
                                        {plan.features.map((feature, i) => (
                                            <li key={i} className="flex gap-x-3">
                                                <CheckCircle2 className={`h-6 w-5 flex-none ${plan.highlight ? 'text-primary' : 'text-gray-400'}`} aria-hidden="true" />
                                                {feature}
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <Link
                                    href={route("services")}
                                    className={`mt-8 block rounded-xl px-3 py-3 text-center text-sm font-semibold leading-6 shadow-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 transition-all duration-300
                                    ${plan.highlight
                                            ? "bg-primary text-white hover:bg-primary/90 focus-visible:outline-primary shadow-primary/20"
                                            : "bg-primary/10 text-primary hover:bg-primary/20"
                                        }`}
                                >
                                    Select Plan
                                </Link>
                            </div>
                        );
                    })}

                </div>

            </div>
        </section>
    );
}
