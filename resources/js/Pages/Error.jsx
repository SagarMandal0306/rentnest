import React from 'react';
import { Head, Link } from '@inertiajs/react';
import { motion } from 'framer-motion';
import { Home, ArrowLeft, ShieldAlert, FileSearch, AlertTriangle, LifeBuoy, Wrench, Lock, ServerCrash, CloudOff } from 'lucide-react';

export default function Error({ status }) {
    // Fallback status if somehow undefined
    const errorCode = [403, 404, 500, 503].includes(status) ? status : 500;

    // Configuration for different error states
    const config = {
        404: {
            title: '404: Page Not Found',
            heading: <>Lost in <span className="text-cyan-500 italic">Space?</span></>,
            desc: "The page you're looking for seems to have drifted into the unknown. Let's get you back to safe territory.",
            icon: CloudOff,
            colors: {
                text: 'text-cyan-500',
                btn: 'bg-cyan-500 hover:bg-cyan-600 shadow-cyan-500/30',
                iconBox: 'bg-cyan-50 border-cyan-200 text-cyan-600 shadow-cyan-200/50',
                glow1: 'bg-cyan-400/20',
                glow2: 'bg-blue-400/20',
            },
            iconAnim: { y: [-8, 8, -8], transition: { repeat: Infinity, duration: 4, ease: "easeInOut" } }
        },
        403: {
            title: '403: Forbidden',
            heading: <>Access <span className="text-rose-500 italic">Denied</span></>,
            desc: "Hold up! You don't have the proper clearance to enter this area. Please verify your credentials.",
            icon: Lock,
            colors: {
                text: 'text-rose-500',
                btn: 'bg-rose-500 hover:bg-rose-600 shadow-rose-500/30',
                iconBox: 'bg-rose-50 border-rose-200 text-rose-600 shadow-rose-200/50',
                glow1: 'bg-rose-400/20',
                glow2: 'bg-orange-400/20',
            },
            iconAnim: { x: [-3, 3, -3, 3, 0], transition: { repeat: Infinity, duration: 0.5, repeatDelay: 2.5 } }
        },
        500: {
            title: '500: Server Error',
            heading: <>Server <span className="text-amber-500 italic">Meltdown</span></>,
            desc: "Whoops! Our servers are having a little hiccup right now. Our engineers have been alerted.",
            icon: ServerCrash,
            colors: {
                text: 'text-amber-500',
                btn: 'bg-amber-500 hover:bg-amber-600 shadow-amber-500/30',
                iconBox: 'bg-amber-50 border-amber-200 text-amber-600 shadow-amber-200/50',
                glow1: 'bg-amber-400/20',
                glow2: 'bg-red-400/20',
            },
            iconAnim: { rotate: [-5, 5, -5], scale: [1, 1.1, 1], transition: { repeat: Infinity, duration: 2, ease: "easeInOut" } }
        },
        503: {
            title: '503: Service Unavailable',
            heading: <>Under <span className="text-indigo-500 italic">Maintenance</span></>,
            desc: "We're currently upgrading our systems to serve you better. We'll be back online shortly!",
            icon: Wrench,
            colors: {
                text: 'text-indigo-500',
                btn: 'bg-indigo-500 hover:bg-indigo-600 shadow-indigo-500/30',
                iconBox: 'bg-indigo-50 border-indigo-200 text-indigo-600 shadow-indigo-200/50',
                glow1: 'bg-indigo-400/20',
                glow2: 'bg-purple-400/20',
            },
            iconAnim: { rotate: 360, transition: { repeat: Infinity, duration: 8, ease: "linear" } }
        },
    };

    const currentTheme = config[errorCode];
    const Icon = currentTheme.icon;

    // Framer Motion Variants
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { staggerChildren: 0.15, delayChildren: 0.1 } }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100, damping: 10 } }
    };

    return (
        <div className="relative min-h-screen bg-slate-50 flex items-center justify-center p-6 font-primary overflow-hidden">
            <Head title={currentTheme.title} />

            {/* Subtle Grid Background */}
            <div className="absolute inset-0 z-0 opacity-20 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>

            {/* Animated Ambient Glows based on Error Code */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl h-full -z-10 pointer-events-none">
                <motion.div 
                    animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.8, 0.5] }}
                    transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                    className={`absolute top-1/4 left-1/4 w-96 h-96 rounded-full blur-[120px] ${currentTheme.colors.glow1}`}
                ></motion.div>
                <motion.div 
                    animate={{ scale: [1, 1.3, 1], opacity: [0.4, 0.7, 0.4] }}
                    transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                    className={`absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full blur-[120px] ${currentTheme.colors.glow2}`}
                ></motion.div>
            </div>

            <div className="max-w-xl w-full text-center relative z-10">
                {/* Giant Background Number */}
                <motion.div 
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 0.04, scale: 1 }}
                    transition={{ duration: 1 }}
                    className="absolute left-1/2 -top-24 -translate-x-1/2 select-none pointer-events-none text-[20rem] font-black leading-none text-slate-900"
                >
                    {errorCode}
                </motion.div>

                {/* Main Content Box */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    className="relative bg-white/60 backdrop-blur-xl border border-white p-8 md:p-12 rounded-[2.5rem] shadow-2xl shadow-slate-200/50"
                >
                    {/* Animated Icon */}
                    <motion.div variants={itemVariants} className="flex justify-center mb-8">
                        <motion.div 
                            animate={currentTheme.iconAnim}
                            className={`w-24 h-24 rounded-3xl flex items-center justify-center shadow-xl border ${currentTheme.colors.iconBox}`}
                        >
                            <Icon className="w-12 h-12" strokeWidth={1.5} />
                        </motion.div>
                    </motion.div>

                    <motion.h1 variants={itemVariants} className="text-4xl md:text-5xl font-[950] text-slate-900 tracking-tight leading-tight mb-4">
                        {currentTheme.heading}
                    </motion.h1>

                    <motion.p variants={itemVariants} className="text-lg text-slate-500 font-medium max-w-md mx-auto mb-10 leading-relaxed">
                        {currentTheme.desc}
                    </motion.p>

                    {/* Action Buttons */}
                    <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <motion.button
                            whileHover={{ scale: 1.03 }}
                            whileTap={{ scale: 0.97 }}
                            onClick={() => window.location.href = '/'}
                            className={`w-full sm:w-auto text-white px-8 py-4 rounded-2xl font-bold flex items-center justify-center gap-2 transition-colors shadow-lg ${currentTheme.colors.btn}`}
                        >
                            <Home className="w-5 h-5" />
                            Go Back Home
                        </motion.button>

                        <motion.button
                            whileHover={{ scale: 1.03 }}
                            whileTap={{ scale: 0.97 }}
                            onClick={() => window.history.back()}
                            className="w-full sm:w-auto bg-white text-slate-600 px-8 py-4 rounded-2xl font-bold border border-slate-200 flex items-center justify-center gap-2 hover:bg-slate-50 hover:text-slate-900 transition-colors shadow-sm"
                        >
                            <ArrowLeft className="w-5 h-5" />
                            Previous Page
                        </motion.button>
                    </motion.div>
                </motion.div>

                {/* Footer Badges */}
                <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1, duration: 1 }}
                    className="mt-12 flex items-center justify-center gap-8"
                >
                    <div className="flex items-center gap-2.5 opacity-50 hover:opacity-100 transition-opacity cursor-help">
                        <div className="bg-slate-200 p-2 rounded-lg text-slate-600">
                            <LifeBuoy className="w-4 h-4" />
                        </div>
                        <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Support</span>
                    </div>
                    <div className="flex items-center gap-2.5 opacity-50 hover:opacity-100 transition-opacity cursor-help">
                        <div className="bg-slate-200 p-2 rounded-lg text-slate-600">
                            <ShieldAlert className="w-4 h-4" />
                        </div>
                        <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Security</span>
                    </div>
                </motion.div>
            </div>

            <style dangerouslySetInnerHTML={{
                __html: `
                @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;700;800;900&display=swap');
                .font-primary { font-family: 'Plus Jakarta Sans', sans-serif; }
            `}} />
        </div>
    );
}