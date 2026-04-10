import { Link } from "@inertiajs/react";
import { ArrowRight, Truck, Snowflake, Headset, Wind } from "lucide-react";

// Pre-defined values for animations to avoid React hydration mismatches
const windLines = [
    { top: "15%", width: "150px", duration: "5s", delay: "0s", opacity: 0.5 },
    { top: "35%", width: "250px", duration: "8s", delay: "2s", opacity: 0.3 },
    { top: "55%", width: "180px", duration: "6s", delay: "4s", opacity: 0.6 },
    { top: "75%", width: "300px", duration: "7s", delay: "1s", opacity: 0.4 },
    { top: "85%", width: "120px", duration: "5s", delay: "3s", opacity: 0.7 },
];

const frostParticles = [
    { top: "20%", left: "10%", size: "8px", duration: "12s", delay: "0s" },
    { top: "40%", left: "30%", size: "5px", duration: "15s", delay: "2s" },
    { top: "60%", left: "70%", size: "10px", duration: "10s", delay: "1s" },
    { top: "80%", left: "50%", size: "6px", duration: "14s", delay: "4s" },
    { top: "30%", left: "80%", size: "9px", duration: "11s", delay: "3s" },
    { top: "10%", left: "60%", size: "5px", duration: "13s", delay: "5s" },
    { top: "70%", left: "20%", size: "7px", duration: "16s", delay: "2.5s" },
];

export default function Hero() {
    return (
        <section className="relative overflow-hidden bg-white pt-10 pb-10 sm:pt-10 sm:pb-10">
            {/* Inline Styles for Air & Frost Animations */}
            <style>{`
                @keyframes blow-wind {
                    0% { transform: translateX(-20vw); opacity: 0; }
                    10% { opacity: 1; }
                    90% { opacity: 1; }
                    100% { transform: translateX(100vw); opacity: 0; }
                }
                @keyframes float-frost {
                    0% { transform: translateY(0) translateX(0) scale(1); opacity: 0; }
                    20% { opacity: 1; }
                    80% { opacity: 1; }
                    100% { transform: translateY(-20vh) translateX(5vw) scale(1.5); opacity: 0; }
                }
                .animate-blow-wind {
                    animation: blow-wind linear infinite;
                }
                .animate-float-frost {
                    animation: float-frost linear infinite;
                }
            `}</style>

            {/* Base Background Pattern (Layer 0) */}
            <div className="absolute inset-0 z-0 h-full w-full bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_70%,transparent_100%)]"></div>

            {/* Cooling Air Elements - Wind & Frost (Layer 1) */}
            <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
                {/* Subtle Ambient Cool Glows */}
                <div className="absolute top-10 left-10 w-96 h-96 bg-cyan-200/30 rounded-full blur-[100px]"></div>
                <div className="absolute bottom-10 right-10 w-96 h-96 bg-blue-200/30 rounded-full blur-[100px]"></div>

                {/* Wind Lines */}
                {windLines.map((line, i) => (
                    <div
                        key={`wind-${i}`}
                        className="absolute left-0"
                        style={{
                            top: line.top,
                            opacity: line.opacity,
                        }}
                    >
                        <div
                            className="h-[3px] bg-gradient-to-r from-transparent via-cyan-400 to-transparent blur-[1px] animate-blow-wind rounded-full"
                            style={{
                                width: line.width,
                                animationDuration: line.duration,
                                animationDelay: line.delay,
                            }}
                        />
                    </div>
                ))}

                {/* Frost Particles */}
                {frostParticles.map((particle, i) => (
                    <div
                        key={`frost-${i}`}
                        className="absolute rounded-full bg-cyan-400 blur-[1px] animate-float-frost shadow-[0_0_8px_rgba(34,211,238,0.8)]"
                        style={{
                            top: particle.top,
                            left: particle.left,
                            width: particle.size,
                            height: particle.size,
                            animationDuration: particle.duration,
                            animationDelay: particle.delay,
                        }}
                    />
                ))}
            </div>

            {/* Centered Content (Layer 2) */}
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="mx-auto max-w-2xl text-center">
                    <div className="mb-6 sm:mb-8 flex justify-center animate-fade-in-up">
                        <div className="relative rounded-2xl sm:rounded-full px-4 py-2 sm:py-1.5 text-xs sm:text-sm leading-relaxed sm:leading-6 text-slate-500 ring-1 ring-slate-900/10 hover:ring-slate-900/20 bg-white/70 backdrop-blur-md flex flex-wrap sm:flex-nowrap items-center justify-center gap-2 shadow-sm">
                            <Wind className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-cyan-500 animate-pulse" />
                            <span className="text-center sm:text-left">
                                A unit of <span className="font-semibold text-slate-900">Zero Degree Cooling</span>.
                            </span>
                            <span className="font-semibold text-cyan-600 flex items-center gap-1">
                                Since 2015 <span aria-hidden="true">&rarr;</span>
                            </span>
                        </div>
                    </div>

                    <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-6xl font-display animate-fade-in-up animation-delay-150 leading-[1.1]">
                        We make cooling simple,
                        <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-500 to-blue-600 pb-2">
                            affordable, and stress-free.
                        </span>
                    </h1>

                    <p className="mt-4 sm:mt-6 text-base sm:text-lg leading-7 sm:leading-8 text-slate-600 animate-fade-in-up animation-delay-300 px-2 sm:px-0">
                        At Rentnest, our mission is to provide hassle-free comfort to every home in Odisha. 
                        As a proud unit of <span className="font-semibold text-slate-900">Zero Degree Cooling</span>, 
                        we ensure premium cooling solutions without heavy investments or maintenance worries.
                    </p>

                    <div className="mt-10 flex items-center justify-center gap-x-6 animate-fade-in-up animation-delay-500">
                        <Link
                            href={route("services")}
                            className="rounded-full bg-slate-900 px-8 py-3.5 text-sm font-semibold text-white shadow-sm hover:bg-slate-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 transition-all duration-300 hover:scale-105 hover:shadow-cyan-500/20 hover:shadow-lg"
                        >
                            Our Services
                        </Link>
                        <Link
                            href={route("contact")}
                            className="text-sm font-semibold leading-6 text-slate-900 flex items-center gap-1 group bg-white/50 backdrop-blur-sm px-4 py-2 rounded-full hover:bg-white/80 transition-colors"
                        >
                            Contact Support <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                        </Link>
                    </div>
                </div>

                {/* Animated Visuals Section */}
                <div className="mt-20 sm:mt-24 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto animate-fade-in-up animation-delay-700">
                    
                    {/* Card 1: Fast Delivery */}
                    <div className="relative group p-8 bg-white/90 backdrop-blur-md rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 overflow-hidden">
                        <div className="absolute top-0 right-0 -mr-8 -mt-8 w-32 h-32 bg-cyan-50 rounded-full blur-2xl group-hover:bg-cyan-100 transition-colors"></div>
                        <div className="relative z-10">
                            <div className="h-14 w-14 bg-cyan-100 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                                <Truck className="h-7 w-7 text-cyan-600 animate-bounce-horizontal" />
                            </div>
                            <h3 className="text-xl font-bold text-slate-900 mb-2 font-display">Swift Delivery</h3>
                            <p className="text-slate-500 text-sm leading-relaxed">
                                We value your time. Our logistics team ensures your AC arrives and is installed within 24 hours.
                            </p>
                        </div>
                        <div className="absolute bottom-0 left-0 h-1 w-full bg-gradient-to-r from-cyan-400 to-blue-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
                    </div>

                    {/* Card 2: Premium Cooling (Center Highlight) */}
                    <div className="relative group p-8 bg-slate-900 rounded-3xl shadow-2xl shadow-cyan-900/30 border border-slate-800 hover:-translate-y-2 transition-all duration-300 overflow-hidden md:-mt-8 md:mb-8">
                        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 to-slate-800"></div>
                        <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-blue-500/20 rounded-full blur-3xl animate-pulse"></div>
                        <div className="absolute top-0 right-0 w-full h-full bg-[linear-gradient(to_bottom_right,transparent,rgba(34,211,238,0.05))]"></div>

                        <div className="relative z-10">
                            <div className="h-16 w-16 bg-blue-500/20 rounded-2xl flex items-center justify-center mb-6 ring-1 ring-blue-500/40 group-hover:ring-blue-400 transition-all">
                                <Snowflake className="h-8 w-8 text-cyan-400 animate-spin-slow" />
                            </div>
                            <h3 className="text-2xl font-bold text-white mb-2 font-display">Premium Cooling</h3>
                            <p className="text-slate-400 text-sm leading-relaxed">
                                Top-tier 5-star rated ACs that not only cool faster but also save significantly on your electricity bills.
                            </p>

                            <div className="mt-6 flex items-center gap-4">
                                <span className="px-3 py-1 rounded-full bg-blue-500/10 text-cyan-400 text-xs font-semibold border border-blue-500/20 shadow-[0_0_10px_rgba(34,211,238,0.1)]">5-Star Rated</span>
                                <span className="px-3 py-1 rounded-full bg-green-500/10 text-green-400 text-xs font-semibold border border-green-500/20">Energy Efficient</span>
                            </div>
                        </div>
                    </div>

                    {/* Card 3: 24/7 Support */}
                    <div className="relative group p-8 bg-white/90 backdrop-blur-md rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 overflow-hidden">
                        <div className="absolute top-0 left-0 -ml-8 -mt-8 w-32 h-32 bg-purple-50 rounded-full blur-2xl group-hover:bg-blue-100 transition-colors"></div>
                        <div className="relative z-10">
                            <div className="h-14 w-14 bg-purple-100 group-hover:bg-blue-100 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                                <Headset className="h-7 w-7 text-purple-600 group-hover:text-blue-600 transition-colors" />
                            </div>
                            <h3 className="text-xl font-bold text-slate-900 mb-2 font-display">Always On Support</h3>
                            <p className="text-slate-500 text-sm leading-relaxed">
                                Facing an issue? Our dedicated support team is just a call away, ensuring specialized maintenance.
                            </p>
                        </div>
                        <a 
                            href="https://wa.me/919797049180?text=Hello%20Rentnest,%20I'd%20like%20to%20know%20more%20about%20your%20services." 
                            target="_blank" 
                            rel="noopener noreferrer" 
                            className="absolute bottom-6 right-6 transition-transform hover:scale-110 active:scale-95 cursor-pointer z-20"
                        >
                            <div className="flex items-center gap-1.5 px-3 py-1 bg-cyan-50 text-cyan-700 text-xs font-bold rounded-full border border-cyan-100 animate-pulse">
                                <span className="w-2 h-2 bg-cyan-500 rounded-full shadow-[0_0_5px_rgba(6,182,212,0.5)]"></span>
                                Live Support
                            </div>
                        </a>
                        <div className="absolute bottom-0 left-0 h-1 w-full bg-gradient-to-r from-purple-400 to-blue-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
                    </div>

                </div>
            </div>
        </section>
    );
}