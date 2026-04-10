import { Zap, ShieldCheck, RefreshCcw, HandCoins } from "lucide-react";

const features = [
    {
        name: "Pocket-Friendly Plans",
        description: "Start renting from just ₹1500/month. Why buy when you can rent for less?",
        icon: HandCoins,
        color: "bg-green-100 text-green-600",
        border: "border-green-200",
        className: "md:col-span-1 md:row-span-1",
    },
    {
        name: "Lightning Fast Delivery",
        description: "Order today, get it installed tomorrow. Our 24-hour promise keeps you cool without the wait.",
        icon: Zap,
        color: "bg-yellow-100 text-yellow-600",
        border: "border-yellow-200",
        className: "md:col-span-1 md:row-span-1",
    },
    {
        name: "Zero Maintenance cost",
        description: "Forget service charges. We handle all repairs and maintenance for free throughout your rental period.",
        icon: ShieldCheck,
        color: "bg-blue-100 text-blue-600",
        border: "border-blue-200",
        className: "md:col-span-2 md:row-span-1 bg-gradient-to-br from-blue-50 to-white",
    },
    {
        name: "Easy Returns & Upgrades",
        description: "Moving out? Or need a bigger AC? Return or upgrade anytime with just a click.",
        icon: RefreshCcw,
        color: "bg-purple-100 text-purple-600",
        border: "border-purple-200",
        className: "md:col-span-2 md:row-span-1",
    },
];

export default function WhyChooseUs() {
    return (
        <section className="bg-white py-24 sm:py-10">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">

                {/* Header */}
                <div className="mx-auto max-w-2xl text-center mb-10 sm:mb-16 animate-fade-in-up px-4">
                    <h2 className="text-xs sm:text-base font-semibold leading-7 text-cyan-600 uppercase tracking-wide">
                        Why Choose Rentnest?
                    </h2>
                    <p className="mt-2 text-2xl sm:text-4xl font-bold tracking-tight text-slate-900 font-display">
                        The Smartest Way to Cool Your Home.
                    </p>
                    <p className="mt-4 text-base sm:text-lg leading-7 sm:leading-8 text-slate-600">
                        We don't just rent appliances; we deliver peace of mind. Here is why thousands of homes in Odisha trust us.
                    </p>
                </div>

                {/* Bento Grid Layout - Balanced */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6 max-w-5xl mx-auto">
                    {features.map((feature, index) => (
                        <div
                            key={feature.name}
                            className={`relative group p-8 rounded-3xl border transition-all duration-300 hover:shadow-xl hover:-translate-y-1 ${feature.border} ${feature.className || "bg-white"} animate-fade-in-up`}
                            style={{ animationDelay: `${index * 150}ms` }}
                        >
                            <div className={`h-12 w-12 rounded-xl flex items-center justify-center mb-6 ${feature.color} group-hover:scale-110 transition-transform duration-300`}>
                                <feature.icon className="h-6 w-6" aria-hidden="true" />
                            </div>

                            <h3 className="text-lg sm:text-xl font-bold text-slate-900 mb-2 sm:mb-3 font-display transition-colors group-hover:text-cyan-600">
                                {feature.name}
                            </h3>
                            <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                                {feature.description}
                            </p>

                            {/* Decorative Glow */}
                            <div className={`absolute -right-6 -bottom-6 w-24 h-24 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 ${feature.color.replace('text-', 'bg-').replace('100', '100/50')}`}></div>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
}
