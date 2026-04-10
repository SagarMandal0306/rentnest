import React from 'react';
import MainLayout from '@/Layouts/MainLayout';
import { Head } from '@inertiajs/react';
import { Phone, Mail, MapPin, Clock, Send, MessageSquare } from 'lucide-react';

export default function Contact() {
    return (
        <MainLayout>
            <Head title="Contact Us" />

            <section className="relative overflow-hidden bg-slate-50 py-10 sm:py-10">

                {/* Background Pattern */}
                <div className="absolute inset-0 -z-10 h-full w-full bg-white bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_70%,transparent_100%)]"></div>

                <div className="mx-auto max-w-7xl px-6 lg:px-8">

                    {/* Header */}
                    <div className="mx-auto max-w-2xl text-center mb-16 animate-fade-in-up">
                        <h2 className="text-base font-semibold leading-7 text-cyan-600 uppercase tracking-wide">
                            Get in Touch
                        </h2>
                        <h1 className="text-3xl font-extrabold text-slate-900 sm:text-4xl font-display tracking-tight">
                            We'd Love to Hear from You.
                        </h1>
                        <p className="mt-4 text-lg leading-8 text-slate-600">
                            Have a question about our rental plans? Need support? Or just want to say hi?
                            Our team is ready to help.
                        </p>
                    </div>

                    <div className="mx-auto grid max-w-4xl grid-cols-1 gap-x-8 gap-y-16 lg:grid-cols-2">

                        {/* Contact Info Cards */}
                        <div className="relative animate-fade-in-up animation-delay-300">

                            {/* Decorative Blur */}
                            <div className="absolute -top-10 -left-10 w-72 h-72 bg-cyan-100 rounded-full blur-3xl opacity-50 mix-blend-multiply"></div>
                            <div className="absolute -bottom-10 -right-10 w-72 h-72 bg-purple-100 rounded-full blur-3xl opacity-50 mix-blend-multiply"></div>

                            <div className="relative flex flex-col gap-6">
                                {/* Card 1: Sales / Support */}
                                <div className="flex gap-4 p-6 bg-white/60 backdrop-blur-md border border-white/50 rounded-2xl shadow-lg hover:-translate-y-1 transition-transform duration-300">
                                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-cyan-100 text-cyan-600">
                                        <Phone className="h-6 w-6" />
                                    </div>
                                    <div>
                                        <h3 className="text-base font-semibold leading-7 text-slate-900">Call Us</h3>
                                        <p className="mt-2 text-sm leading-6 text-slate-600">
                                            Mon-Sat from 8am to 8pm.
                                        </p>
                                        <p className="mt-1 text-sm font-semibold text-slate-900 hover:text-cyan-600 transition-colors">
                                            <a href="tel:+919777049180">+91 9777049180</a>
                                        </p>
                                    </div>
                                </div>

                                {/* Card 2: Email */}
                                <div className="flex gap-4 p-6 bg-white/60 backdrop-blur-md border border-white/50 rounded-2xl shadow-lg hover:-translate-y-1 transition-transform duration-300">
                                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-purple-100 text-purple-600">
                                        <Mail className="h-6 w-6" />
                                    </div>
                                    <div>
                                        <h3 className="text-base font-semibold leading-7 text-slate-900">Email Us</h3>
                                        <p className="mt-2 text-sm leading-6 text-slate-600">
                                            For quotes and general inquiries.
                                        </p>
                                        <p className="mt-1 text-sm font-semibold text-slate-900 hover:text-purple-600 transition-colors">
                                            <a href="mailto:rentnest@gmail.com">rentnest@gmail.com</a>
                                        </p>
                                    </div>
                                </div>

                                {/* Card 3: Address */}
                                <div className="flex gap-4 p-6 bg-white/60 backdrop-blur-md border border-white/50 rounded-2xl shadow-lg hover:-translate-y-1 transition-transform duration-300">
                                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-green-100 text-green-600">
                                        <MapPin className="h-6 w-6" />
                                    </div>
                                    <div>
                                        <h3 className="text-base font-semibold leading-7 text-slate-900">Visit Us</h3>
                                        <p className="mt-2 text-sm leading-6 text-slate-600">
                                            N6/450, Nayapalli <br /> Near Bank Of India <br /> Bhubaneswar, Odisha 
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Contact Form */}
                        <form className="relative bg-white rounded-3xl shadow-xl p-8 sm:p-10 border border-slate-100 animate-fade-in-up animation-delay-500">
                            <div className="grid grid-cols-1 gap-y-6">
                                <div>
                                    <label htmlFor="first-name" className="block text-sm font-semibold leading-6 text-slate-900">First name</label>
                                    <div className="mt-2.5">
                                        <input type="text" name="first-name" id="first-name" autoComplete="given-name" className="block w-full rounded-xl border-0 px-3.5 py-2 text-slate-900 shadow-sm ring-1 ring-inset ring-slate-300 placeholder:text-slate-400 focus:ring-2 focus:ring-inset focus:ring-cyan-600 sm:text-sm sm:leading-6 transition-shadow duration-200" />
                                    </div>
                                </div>
                                <div>
                                    <label htmlFor="last-name" className="block text-sm font-semibold leading-6 text-slate-900">Last name</label>
                                    <div className="mt-2.5">
                                        <input type="text" name="last-name" id="last-name" autoComplete="family-name" className="block w-full rounded-xl border-0 px-3.5 py-2 text-slate-900 shadow-sm ring-1 ring-inset ring-slate-300 placeholder:text-slate-400 focus:ring-2 focus:ring-inset focus:ring-cyan-600 sm:text-sm sm:leading-6 transition-shadow duration-200" />
                                    </div>
                                </div>
                                <div>
                                    <label htmlFor="email" className="block text-sm font-semibold leading-6 text-slate-900">Email</label>
                                    <div className="mt-2.5">
                                        <input type="email" name="email" id="email" autoComplete="email" className="block w-full rounded-xl border-0 px-3.5 py-2 text-slate-900 shadow-sm ring-1 ring-inset ring-slate-300 placeholder:text-slate-400 focus:ring-2 focus:ring-inset focus:ring-cyan-600 sm:text-sm sm:leading-6 transition-shadow duration-200" />
                                    </div>
                                </div>
                                <div>
                                    <label htmlFor="message" className="block text-sm font-semibold leading-6 text-slate-900">Message</label>
                                    <div className="mt-2.5">
                                        <textarea name="message" id="message" rows={4} className="block w-full rounded-xl border-0 px-3.5 py-2 text-slate-900 shadow-sm ring-1 ring-inset ring-slate-300 placeholder:text-slate-400 focus:ring-2 focus:ring-inset focus:ring-cyan-600 sm:text-sm sm:leading-6 transition-shadow duration-200"></textarea>
                                    </div>
                                </div>
                            </div>
                            <div className="mt-8 flex justify-end">
                                <button type="submit" className="flex items-center gap-2 rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-slate-800 transition-all duration-300 hover:scale-105 active:scale-95">
                                    Send Message
                                    <Send className="h-4 w-4" />
                                </button>
                            </div>
                        </form>

                    </div>
                </div>
            </section>
        </MainLayout>
    );
}
