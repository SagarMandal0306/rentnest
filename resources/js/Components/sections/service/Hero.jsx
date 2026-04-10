import React from 'react';
import { Sparkles, ArrowRight } from 'lucide-react';

export default function Hero() {
    return (
        <section className="relative overflow-hidden bg-white pt-10 pb-10 sm:pt-10 sm:pb-10">
            {/* Background Decor */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl pointer-events-none">
                <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl mix-blend-multiply animate-blob"></div>
                <div className="absolute top-20 right-1/4 w-96 h-96 bg-secondary/10 rounded-full blur-3xl mix-blend-multiply animate-blob animation-delay-2000"></div>
            </div>

            <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
                <div className="mx-auto max-w-2xl text-center">
                    <div className="mb-8 flex justify-center">
                        <div className="relative rounded-full px-3 py-1 text-sm leading-6 text-slate-600 ring-1 ring-slate-900/10 hover:ring-slate-900/20 transition-all flex items-center gap-2 bg-white/50 backdrop-blur-sm">
                            <Sparkles className="h-4 w-4 text-primary" />
                            <span className="font-semibold text-primary">Cooling Reimagined</span>
                            <span className="h-4 w-px bg-slate-200 mx-1"></span>
                            <a href="#plans" className="font-semibold text-slate-900 flex items-center gap-1">
                                Check plans <ArrowRight className="h-3 w-3" />
                            </a>
                        </div>
                    </div>

                    <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-6xl font-display">
                        <span className="block italic text-primary">Premium</span>
                        Air Conditioning Services
                    </h1>

                    <p className="mt-6 text-lg leading-8 text-slate-600 max-w-xl mx-auto">
                        Experience ultimate comfort with our range of high-performance AC units.
                        Flexible rentals, zero maintenance worries, and pure cooling power.
                    </p>

                  
                </div>
            </div>

            {/* Bottom Gradient Fade */}
            <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-slate-50 to-transparent"></div>
        </section>
    );
}
