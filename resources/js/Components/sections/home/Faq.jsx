import React, { useState } from 'react';
import { Plus, Minus, HelpCircle } from 'lucide-react';

const faqData = [
    {
        question: "How does the AC rental process work?",
        answer: "It's simple! browse our products, choose your AC model, complete the quick KYC, make the payment, and we'll install it within 24 hours."
    },
    {
        question: "Is there a minimum rental duration?",
        answer: "Yes, our standard plans start with a minimum commitment of 3 months, though we offer flexible options for longer durations."
    },
    {
        question: "Are installation and maintenance free?",
        answer: "There is a one-time charge for installation, while periodic maintenance is provided for free as part of your rental plan to ensure your comfort."
    },
    {
        question: "What if the AC stops working?",
        answer: "Just raise a maintenance ticket through your profile, and our technician will resolve it or replace the unit within 24-48 hours."
    },
    {
        question: "Is there a security deposit?",
        answer: "We charge a minimal refundable security deposit to ensure the safety of the equipment, which is returned within 7 days after the pickup."
    },
    {
        question: "Can I upgrade or downgrade my AC model?",
        answer: "Yes, you can request an upgrade or downgrade after your current billing cycle, subject to availability. Contact our support for assistance."
    }
];

export default function Faq() {
    const [openIndex, setOpenIndex] = useState(0);

    const toggleAccordion = (index) => {
        setOpenIndex(openIndex === index ? -1 : index);
    };

    return (
        <section className="py-24 bg-white relative overflow-hidden">
            {/* Background elements */}
            <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-cyan-50 rounded-full blur-[120px] -z-10 opacity-60"></div>
            <div className="absolute bottom-0 left-0 w-1/3 h-1/3 bg-blue-50 rounded-full blur-[120px] -z-10 opacity-60"></div>

            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-100/50 text-cyan-700 text-xs font-bold mb-4 border border-cyan-200">
                        <HelpCircle className="w-3.5 h-3.5" />
                        Got Questions?
                    </div>
                    <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-slate-900 mb-6 font-display">
                        Frequently Asked Questions
                    </h2>
                    <p className="text-lg text-slate-600 leading-relaxed">
                        Everything you need to know about our AC rental services. Can't find the answer? 
                        Reach out to our support team.
                    </p>
                </div>

                <div className="max-w-4xl mx-auto space-y-4">
                    {faqData.map((item, index) => (
                        <div 
                            key={index} 
                            className={`group border rounded-3xl transition-all duration-300 ${
                                openIndex === index 
                                ? 'border-cyan-200 bg-white shadow-xl shadow-cyan-500/5 ring-1 ring-cyan-500/10' 
                                : 'border-slate-100 bg-slate-50/50 hover:bg-white hover:border-slate-200 hover:shadow-md'
                            }`}
                        >
                            <button
                                onClick={() => toggleAccordion(index)}
                                className="w-full text-left px-8 py-6 flex items-center justify-between focus:outline-none"
                            >
                                <span className={`text-lg font-bold transition-colors ${
                                    openIndex === index ? 'text-slate-900' : 'text-slate-700 group-hover:text-slate-900'
                                }`}>
                                    {item.question}
                                </span>
                                <div className={`flex-shrink-0 ml-4 p-1.5 rounded-full transition-all duration-300 ${
                                    openIndex === index 
                                    ? 'bg-cyan-500 text-white rotate-0' 
                                    : 'bg-slate-200 text-slate-500 group-hover:bg-slate-300'
                                }`}>
                                    {openIndex === index ? (
                                        <Minus className="w-5 h-5" />
                                    ) : (
                                        <Plus className="w-5 h-5" />
                                    )}
                                </div>
                            </button>
                            
                            <div 
                                className={`overflow-hidden transition-all duration-300 ease-in-out ${
                                    openIndex === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                                }`}
                            >
                                <div className="px-8 pb-8 text-slate-600 leading-relaxed">
                                    <p className="border-t border-slate-100 pt-6">
                                        {item.answer}
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
