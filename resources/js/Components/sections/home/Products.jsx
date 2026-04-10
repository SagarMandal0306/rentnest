import { Link } from "@inertiajs/react";
import { Check, Wind, ShieldCheck, Truck, Clock, Zap } from "lucide-react";

export default function Products({ products = [] }) {
    // If no products from DB, we can show a fallback or nothing
    // For now, let's just map the ones we have

    return (
        <section className="relative overflow-hidden bg-slate-50 py-10 sm:py-10">
            {/* Background Decor */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl pointer-events-none">
                <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl mix-blend-multiply animate-blob"></div>
                <div className="absolute top-20 right-10 w-72 h-72 bg-secondary/10 rounded-full blur-3xl mix-blend-multiply animate-blob animation-delay-2000"></div>
                <div className="absolute -bottom-8 left-20 w-72 h-72 bg-primary/20 rounded-full blur-3xl mix-blend-multiply animate-blob animation-delay-4000"></div>
            </div>

            <div className="relative mx-auto max-w-7xl px-6 lg:px-8">

                {/* Section Header */}
                <div className="mx-auto max-w-2xl text-center mb-10">
                    <h2 className="text-base font-semibold  leading-7 text-primary uppercase tracking-wide">
                        Premium Cooling Solutions
                    </h2>
                    <h2 className="text-3xl font-extrabold text-slate-900 sm:text-4xl font-display tracking-tight">
                        Our Services
                    </h2>
                    <p className="mt-6 text-lg leading-8 text-gray-600">
                        Top-tier air conditioners available on flexible rental plans.
                        Free installation, maintenance, and pickup included.
                    </p>
                </div>

                {/* Product Grid */}
                <div className="mx-auto grid max-w-lg grid-cols-1 gap-8 lg:max-w-none lg:grid-cols-3">
                    {products.map((product, index) => (
                        <div
                            key={index}
                            className={`flex flex-col justify-between rounded-2xl bg-white p-6 shadow-xl ring-1 ring-gray-200 transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 group relative overflow-hidden
                            ${product.recommended ? 'ring-2 ring-primary scale-105 z-10' : ''}`}
                        >
                            {/* Recommended Badge */}
                            {product.recommended && (
                                <div className="absolute top-0 right-0 -mt-2 -mr-2 bg-gradient-to-r from-primary to-secondary text-white text-[10px] font-bold px-3 py-1.5 rounded-bl-lg shadow-lg z-20">
                                    {product.highlightValues}
                                </div>
                            )}

                            <div>
                                <div className="flex items-center justify-between gap-x-4">
                                    <h3 id={product.name} className="text-lg font-bold leading-tight text-gray-900">
                                        {product.name}
                                    </h3>
                                </div>

                                <p className="mt-2 text-xs leading-5 text-gray-500 line-clamp-2">
                                    Premium cooling solution tailored for your specific requirements.
                                </p>

                                {/* Product Image */}
                                <div className="mt-4 relative h-36 w-full flex items-center justify-center bg-gray-50 rounded-lg overflow-hidden group-hover:bg-primary/5 transition-colors">
                                    <img
                                        src={product.image || "/images/placeholder.png"}
                                        alt={product.name}
                                        className="h-full w-full object-contain p-2 transition-transform duration-500 group-hover:scale-110"
                                    />
                                </div>

                                {/* Price */}
                                <div className="mt-4">
                                    <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider leading-none mb-1">Starting from</p>
                                    <p className="flex items-baseline gap-x-1">
                                        <span className="text-3xl font-bold tracking-tight text-gray-900">₹{product.starting_price || '---'}</span>
                                        <span className="text-xs font-semibold leading-6 text-gray-600">/ month</span>
                                    </p>
                                </div>

                                {/* Features List */}
                                <ul role="list" className="mt-6 space-y-2 text-xs leading-5 text-gray-600">
                                    <li className="flex gap-x-2">
                                        <Check className="h-4 w-4 flex-none text-primary" aria-hidden="true" />
                                        Free Installation
                                    </li>
                                    <li className="flex gap-x-2">
                                        <Check className="h-4 w-4 flex-none text-primary" aria-hidden="true" />
                                        Periodic Service
                                    </li>
                                    <li className="flex gap-x-2">
                                        <Check className="h-4 w-4 flex-none text-primary" aria-hidden="true" />
                                        Quick Support
                                    </li>
                                </ul>
                            </div>

                            <Link
                                href={route("product.details", { slug: product.slug, variant: product.id })}
                                className={`mt-6 block rounded-lg px-3 py-2.5 text-center text-sm font-semibold leading-5 shadow-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 transition-all duration-300
                                ${product.recommended
                                        ? 'bg-primary text-white hover:bg-primary/95 focus-visible:outline-primary shadow-primary/20'
                                        : 'bg-primary/10 text-primary hover:bg-primary/20'}`}
                            >
                                Book Now
                            </Link>
                        </div>
                    ))}
                </div>

                {/* Rental Benefits Strip */}
                <div className="mt-20 rounded-2xl bg-slate-900 py-10 px-6 sm:py-16 sm:px-12 lg:px-16 shadow-2xl relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-r from-slate-900 to-primary/20 opacity-90"></div>
                    {/* Decorative circles */}
                    <div className="absolute top-0 left-0 -translate-x-1/3 -translate-y-1/3 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
                    <div className="absolute bottom-0 right-0 translate-x-1/3 translate-y-1/3 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>

                    <div className="relative z-10 mx-auto grid max-w-2xl grid-cols-1 gap-x-8 gap-y-10 lg:max-w-none lg:grid-cols-4 text-center sm:text-left">
                        <div className="flex flex-col items-center sm:items-start">
                            <div className="rounded-lg bg-white/10 p-3 ring-1 ring-white/20">
                                <Truck className="h-6 w-6 text-white" />
                            </div>
                            <h3 className="mt-4 text-base font-semibold leading-7 text-white">Free Delivery</h3>
                            <p className="mt-2 text-sm leading-6 text-gray-300">Fast & safe delivery to your doorstep at no extra cost.</p>
                        </div>
                        <div className="flex flex-col items-center sm:items-start">
                            <div className="rounded-lg bg-white/10 p-3 ring-1 ring-white/20">
                                <Zap className="h-6 w-6 text-white" />
                            </div>
                            <h3 className="mt-4 text-base font-semibold leading-7 text-white">Free Installation</h3>
                            <p className="mt-2 text-sm leading-6 text-gray-300">Expert setup included with every rental plan.</p>
                        </div>
                        <div className="flex flex-col items-center sm:items-start">
                            <div className="rounded-lg bg-white/10 p-3 ring-1 ring-white/20">
                                <ShieldCheck className="h-6 w-6 text-white" />
                            </div>
                            <h3 className="mt-4 text-base font-semibold leading-7 text-white">Free Maintenance</h3>
                            <p className="mt-2 text-sm leading-6 text-gray-300">We take care of servicing and repairs for you.</p>
                        </div>
                        <div className="flex flex-col items-center sm:items-start">
                            <div className="rounded-lg bg-white/10 p-3 ring-1 ring-white/20">
                                <Clock className="h-6 w-6 text-white" />
                            </div>
                            <h3 className="mt-4 text-base font-semibold leading-7 text-white">Flexible Tenure</h3>
                            <p className="mt-2 text-sm leading-6 text-gray-300">Upgrade, downgrade, or return anytime easily.</p>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
}
