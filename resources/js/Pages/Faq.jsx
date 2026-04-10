import React from 'react';
import { Head } from '@inertiajs/react';
import MainLayout from '@/Layouts/MainLayout';
import FaqComponent from '@/Components/sections/home/Faq';
import { HelpCircle, ChevronRight, Home } from 'lucide-react';
import { Link } from '@inertiajs/react';

export default function FaqPage() {
    return (
        <MainLayout>
            <Head title="FAQ - Frequently Asked Questions" />
            
            {/* Page Header */}
            <div className="relative pt-32 pb-16 overflow-hidden bg-slate-900">
                {/* Background Pattern */}
                <div className="absolute inset-0 z-0 h-full w-full bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:24px_24px] opacity-[0.05]"></div>
                <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-br from-cyan-500/20 via-transparent to-purple-500/10 grayscale-[0.2]"></div>
                
                <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
                    {/* Breadcrumbs */}
                    <nav className="flex items-center gap-2 mb-8 text-sm font-medium text-slate-400">
                        <Link href={route('home')} className="hover:text-cyan-400 transition-colors flex items-center gap-1.5">
                            <Home className="w-4 h-4" />
                            Home
                        </Link>
                        <ChevronRight className="w-4 h-4" />
                        <span className="text-white">FAQ</span>
                    </nav>

                    <div className="max-w-3xl">
                        <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-white mb-6 font-display leading-[1.1]">
                            Help Center & <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">FAQ</span>
                        </h1>
                        <p className="text-lg text-slate-400 leading-relaxed max-w-2xl">
                            Find answers to common questions about our AC rental services, process, and support. 
                            We're here to help you stay cool and comfortable.
                        </p>
                    </div>
                </div>
            </div>

            {/* FAQ Section */}
            <FaqComponent />

            {/* Still have questions? Section */}
            <section className="pb-32 bg-white">
                <div className="max-w-7xl mx-auto px-6 lg:px-8">
                    <div className="relative group p-1 w-full max-w-4xl mx-auto overflow-hidden rounded-[2.5rem]">
                        <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-600 animate-pulse-slow"></div>
                        <div className="relative bg-slate-900 rounded-[2.4rem] p-12 text-center md:text-left md:flex items-center justify-between gap-8">
                            <div className="max-w-xl mb-8 md:mb-0">
                                <h3 className="text-2xl font-bold text-white mb-4">Still have questions?</h3>
                                <p className="text-slate-400">
                                    Can't find what you're looking for? Reach out to our dedicated support team. 
                                    We resolve 95% of queries within 2 hours.
                                </p>
                            </div>
                            <div className="flex flex-col sm:flex-row gap-4 flex-shrink-0">
                                <Link
                                    href={route('contact')}
                                    className="px-8 py-4 bg-white text-slate-900 font-bold rounded-2xl hover:bg-cyan-50 transition-all duration-300 transform hover:scale-105"
                                >
                                    Contact Support
                                </Link>
                                <a
                                    href="https://wa.me/919777049180"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="px-8 py-4 bg-cyan-600 text-white font-bold rounded-2xl hover:bg-cyan-700 transition-all duration-300 transform hover:scale-105 border border-cyan-500"
                                >
                                    Chat on WhatsApp
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </MainLayout>
    );
}
