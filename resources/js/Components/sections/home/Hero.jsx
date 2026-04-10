import { Link } from "@inertiajs/react";

export default function Hero() {
    return (
        <section className="relative overflow-hidden bg-gradient-to-br from-[#E0F7FA] via-white to-[#E3F2FD] py-10 lg:py-20">

            {/* BACKGROUND WIND ACCENTS */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute top-20 left-10 w-72 h-72 bg-cyan-200/20 rounded-full blur-3xl animate-pulse"></div>
                <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-200/20 rounded-full blur-3xl animate-pulse animation-delay-2000"></div>

                {/* Wind Lines (Simulated with simple divs) */}
                <div className="absolute top-1/4 left-0 w-full h-px">
                    <div className="w-32 h-1 bg-gradient-to-r from-transparent via-cyan-300 to-transparent opacity-50 animate-wind-slow absolute -left-32 top-0"></div>
                </div>
                <div className="absolute top-1/2 left-0 w-full h-px">
                    <div className="w-48 h-1 bg-gradient-to-r from-transparent via-blue-300 to-transparent opacity-40 animate-wind-medium absolute -left-48 top-10"></div>
                </div>
                <div className="absolute bottom-1/3 left-0 w-full h-px">
                    <div className="w-40 h-1 bg-gradient-to-r from-transparent via-cyan-200 to-transparent opacity-60 animate-wind-fast absolute -left-40 top-5"></div>
                </div>
            </div>

            <div className="container mx-auto px-6 relative z-10">
                <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">

                    {/* CONTENT */}
                    <div className="lg:w-1/2 text-center lg:text-left space-y-6">
                        <div className="inline-block px-4 py-1.5 rounded-full bg-cyan-50 border border-cyan-100 text-cyan-600 text-sm font-medium mb-2 shadow-sm">
                            ❄️ Experience Polar Comfort
                        </div>

                        <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold leading-tight text-slate-800">
                            Stay <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-500 to-blue-600">Cool</span> Without <br className="hidden lg:block" /> Buying an AC
                        </h1>

                        <p className="text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                            Premium Split AC Rentals across Odisha.
                            Enjoy the breeze with our flexible 3, 6 & 12-month plans.
                            Free installation, instant cooling, zero maintenance.
                        </p>

                        <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4 font-display">
                            <Link
                                href={route("services")}
                                className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-bold tracking-wide shadow-lg shadow-cyan-500/30 hover:shadow-cyan-500/50 hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2"
                            >
                                <span>View Rental Plans</span>
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                    <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                                </svg>
                            </Link>

                            <Link
                                href={route("contact")}
                                className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-white text-slate-700 font-semibold border-2 border-slate-100 hover:border-cyan-200 hover:bg-cyan-50 hover:text-cyan-600 transition-all duration-300"
                            >
                                Get Free Consultation
                            </Link>
                        </div>

                        {/* FEATURES */}
                        <div className="flex flex-wrap items-center justify-center lg:justify-start gap-6 pt-6 text-sm font-medium font-display text-slate-500">
                            <div className="flex items-center gap-2">
                                <span className="flex items-center justify-center w-6 h-6 rounded-full bg-green-100 text-green-600">
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg>
                                </span>
                                Free Installation
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="flex items-center justify-center w-6 h-6 rounded-full bg-blue-100 text-blue-600">
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg>
                                </span>
                                No Maintenance
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="flex items-center justify-center w-6 h-6 rounded-full bg-purple-100 text-purple-600">
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg>
                                </span>
                                Fast Delivery
                            </div>
                        </div>
                    </div>

                    {/* IMAGE */}
                    <div className="lg:w-1/2 relative">
                        <div className="relative z-10 animate-float">
                            <img
                                src="images/hero-ac1.png"
                                alt="Premium Split AC"
                                className="w-full max-w-lg mx-auto drop-shadow-2xl rounded-xl transform hover:scale-105 transition-transform duration-500"
                            />

                            {/* Floating Stats Card */}
                            <div className="absolute -bottom-6 -left-6 md:bottom-10 md:-left-10 bg-white/90 backdrop-blur-md p-4 rounded-2xl shadow-xl animate-float-delayed border border-white/50">
                                <div className="flex items-center gap-3">
                                    <div className="p-3 bg-cyan-100 rounded-full text-cyan-600">
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                        </svg>
                                    </div>
                                    <div className="font-display">
                                        <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider">Happy Customers</p>
                                        <p className="text-lg font-bold text-slate-800">5,000+</p>
                                    </div>
                                </div>
                            </div>

                            {/* Frost Effect / Decor */}
                            <div className="absolute -top-10 -right-10 w-24 h-24 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-full blur-2xl opacity-30 animate-pulse"></div>
                        </div>

                        {/* Background blobs behind image */}
                        <div className="absolute inset-0 bg-gradient-to-tr from-cyan-200 to-blue-200 rounded-full blur-3xl opacity-30 transform scale-110 -z-10"></div>
                    </div>

                </div>
            </div>
        </section>
    );
}
