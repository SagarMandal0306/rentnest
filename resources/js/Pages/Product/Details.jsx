import React, { useState, useEffect } from 'react';
import MainLayout from '@/Layouts/MainLayout';
import { Head, Link } from '@inertiajs/react';
import { Check, ShieldCheck, Truck, Zap, Clock, Info, ArrowRight, Minus, Plus } from 'lucide-react';

export default function Details({ product, initialVariantId }) {
    // Find initial variant based on query param or default to first
    const findInitialVariant = () => {
        if (initialVariantId) {
            const variant = product.variants.find(v => v.id.toString() === initialVariantId.toString());
            if (variant) return variant;
        }
        return product.variants[0];
    };

    const [selectedVariant, setSelectedVariant] = useState(findInitialVariant());
    const [selectedPricing, setSelectedPricing] = useState(selectedVariant?.pricing[0] || null);
    const [quantity, setQuantity] = useState(1);

    // Update pricing when variant changes
    useEffect(() => {
        if (selectedVariant && selectedVariant.pricing.length > 0) {
            // Try to keep the same tenure if possible
            const currentTenure = selectedPricing?.tenure;
            const newPricing = selectedVariant.pricing.find(p => p.tenure === currentTenure) || selectedVariant.pricing[0];
            setSelectedPricing(newPricing);
        }
    }, [selectedVariant]);

    if (!selectedVariant) {
        return (
            <MainLayout>
                <div className="min-h-screen flex items-center justify-center">
                    <p className="text-slate-500">No variants available for this product.</p>
                </div>
            </MainLayout>
        );
    }

    return (
        <MainLayout>
            <Head title={`${selectedVariant.name} ${product.name}`} />

            <div className="bg-slate-50 min-h-screen py-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    {/* Breadcrumbs */}
                    <nav className="flex mb-8 text-sm text-slate-500" aria-label="Breadcrumb">
                        <ol className="flex items-center space-x-2">
                            <li><Link href="/" className="hover:text-primary">Home</Link></li>
                            <li><ArrowRight className="w-4 h-4" /></li>
                            <li className="font-medium text-slate-900">{product.name}</li>
                        </ol>
                    </nav>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                        {/* Left: Images & Features */}
                        <div className="space-y-8">
                            <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100 flex items-center justify-center relative overflow-hidden group">
                                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                                <img
                                    src={product.image}
                                    alt={selectedVariant.name}
                                    className="h-80 w-auto object-contain transition-transform duration-500 group-hover:scale-105"
                                />
                            </div>

                            <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100">
                                <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                                    <Info className="w-5 h-5 text-primary" />
                                    Product Highlights
                                </h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    {(product.features || []).map((feature, idx) => (
                                        <div key={idx} className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 border border-slate-100/50">
                                            <div className="bg-primary/10 p-1.5 rounded-full">
                                                <Check className="w-4 h-4 text-primary" />
                                            </div>
                                            <span className="text-sm text-slate-700 font-medium">{feature}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Trust Badges */}
                            <div className="grid grid-cols-3 gap-4">
                                <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 text-center">
                                    <div className="bg-emerald-50 w-10 h-10 rounded-full flex items-center justify-center mx-auto mb-3">
                                        <Truck className="w-5 h-5 text-emerald-600" />
                                    </div>
                                    <p className="text-xs font-bold text-slate-900 leading-tight">Free Delivery & Pickup</p>
                                </div>
                                <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 text-center">
                                    <div className="bg-blue-50 w-10 h-10 rounded-full flex items-center justify-center mx-auto mb-3">
                                        <Zap className="w-5 h-5 text-blue-600" />
                                    </div>
                                    <p className="text-xs font-bold text-slate-900 leading-tight">Professional Installation</p>
                                </div>
                                <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 text-center">
                                    <div className="bg-amber-50 w-10 h-10 rounded-full flex items-center justify-center mx-auto mb-3">
                                        <ShieldCheck className="w-5 h-5 text-amber-600" />
                                    </div>
                                    <p className="text-xs font-bold text-slate-900 leading-tight">Free Maintenance</p>
                                </div>
                            </div>
                        </div>

                        {/* Right: Selection & Pricing */}
                        <div className="space-y-6">
                            <div>
                                <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">{product.name}</h1>
                                <p className="text-primary font-semibold tracking-wide uppercase text-xs mt-2">{selectedVariant.name}</p>
                                <p className="mt-4 text-slate-600 leading-relaxed text-sm">
                                    {product.description}
                                </p>
                            </div>

                            {/* Variant Selection */}
                            <div className="space-y-4 pt-4">
                                <label className="text-sm font-bold text-slate-900 uppercase tracking-wider">Choose Variant</label>
                                <div className="grid grid-cols-3 gap-3">
                                    {product.variants.map((variant) => (
                                        <button
                                            key={variant.id}
                                            onClick={() => setSelectedVariant(variant)}
                                            className={`py-3 px-4 rounded-2xl text-sm font-bold transition-all border-2
                                                ${selectedVariant.id === variant.id
                                                    ? 'bg-primary border-primary text-white shadow-lg shadow-primary/25'
                                                    : 'bg-white border-slate-200 text-slate-600 hover:border-primary/30 hover:bg-slate-50'}`}
                                        >
                                            {variant.name}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Tenure Selection */}
                            <div className="space-y-4 pt-4">
                                <label className="text-sm font-bold text-slate-900 uppercase tracking-wider">Select Rental Tenure</label>
                                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                                    {(selectedVariant.pricing || []).map((price) => (
                                        <button
                                            key={price.id}
                                            onClick={() => setSelectedPricing(price)}
                                            className={`relative p-4 rounded-2xl text-left transition-all border-2 group
                                                ${selectedPricing?.id === price.id
                                                    ? 'bg-white border-primary shadow-xl ring-4 ring-primary/5'
                                                    : 'bg-white border-slate-100 text-slate-600 hover:border-slate-200 hover:shadow-md'}`}
                                        >
                                            <span className={`block text-[10px] font-bold uppercase tracking-widest mb-1 
                                                ${selectedPricing?.id === price.id ? 'text-primary' : 'text-slate-400'}`}>
                                                {price.label}
                                            </span>
                                            <div className="flex items-baseline justify-between">
                                                <span className={`text-lg font-extrabold ${selectedPricing?.id === price.id ? 'text-slate-900' : 'text-slate-700'}`}>
                                                    {price.tenure}
                                                </span>
                                            </div>
                                            <div className="mt-1 flex items-baseline gap-1">
                                                <span className={`text-sm font-bold ${selectedPricing?.id === price.id ? 'text-primary' : 'text-slate-500'}`}>
                                                    ₹{price.price}
                                                </span>
                                                <span className="text-[10px] text-slate-400">/mo</span>
                                            </div>
                                            {selectedPricing?.id === price.id && (
                                                <div className="absolute -top-2 -right-2 bg-primary text-white p-1 rounded-full shadow-lg">
                                                    <Check className="w-3 h-3" strokeWidth={3} />
                                                </div>
                                            )}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Quantity & Summary */}
                            <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 space-y-6 mt-8">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-sm font-bold text-slate-900">Quantity</p>
                                        <p className="text-xs text-slate-500">Need more than one?</p>
                                    </div>
                                    <div className="flex items-center bg-slate-50 rounded-xl p-1 border border-slate-100">
                                        <button
                                            type="button"
                                            onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                            className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-white hover:shadow-sm transition-all text-slate-600"
                                        >
                                            <Minus className="w-4 h-4" />
                                        </button>
                                        <input
                                            type="text"
                                            value={quantity}
                                            onChange={(e) => {
                                                const val = e.target.value.replace(/[^0-9]/g, '');
                                                if (val === '') {
                                                    setQuantity('');
                                                } else {
                                                    const num = parseInt(val);
                                                    if (num > 1000) {
                                                        setQuantity(1000);
                                                    } else {
                                                        setQuantity(num > 0 ? num : 1);
                                                    }
                                                }
                                            }}
                                            onBlur={() => {
                                                if (quantity === '' || quantity < 1) {
                                                    setQuantity(1);
                                                } else if (quantity > 1000) {
                                                    setQuantity(1000);
                                                }
                                            }}
                                            className="w-12 text-center font-bold text-slate-900 bg-transparent border-none focus:ring-0 focus:outline-none p-0"
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setQuantity(Math.min(1000, Number(quantity || 0) + 1))}
                                            disabled={quantity >= 1000}
                                            className={`w-10 h-10 flex items-center justify-center rounded-lg transition-all text-slate-600 ${quantity >= 1000 ? 'opacity-30 cursor-not-allowed' : 'hover:bg-white hover:shadow-sm'}`}
                                        >
                                            <Plus className="w-4 h-4" />
                                        </button>
                                    </div>
                                </div>

                                <hr className="border-slate-100" />

                                <div className="space-y-3">
                                    <div className="flex justify-between text-sm">
                                        <span className="text-slate-500">Monthly Rent</span>
                                        <span className="font-bold text-slate-900">₹{selectedPricing?.price || 0} × {quantity}</span>
                                    </div>
                                    <div className="flex justify-between text-sm">
                                        <span className="text-slate-500">Security Deposit</span>
                                        <span className="font-bold text-emerald-600">Refundable ₹{(selectedPricing?.security_deposit || 0) * quantity}</span>
                                    </div>

                                    {/* {[
                                        { label: 'Maintenance', value: selectedPricing?.maintenance_charge },
                                        { label: 'Installation', value: selectedPricing?.installation_charge },
                                        { label: 'Delivery', value: selectedPricing?.delivery_charge },
                                    ].map((charge, idx) => (
                                        <div key={idx} className="flex justify-between text-sm">
                                            <span className="text-slate-500">{charge.label} Fee</span>
                                            <div className="text-right">
                                                <span className={`font-bold ${charge.value === 'Free' ? 'text-emerald-600 uppercase' : 'text-slate-900'}`}>
                                                    {charge.value === 'Free' ? 'Free' : `₹${charge.value}`}
                                                </span>
                                                {charge.value !== 'Free' && (
                                                    <span className="block text-[9px] text-primary font-bold uppercase tracking-tighter">Payable at delivery</span>
                                                )}
                                            </div>
                                        </div>
                                    ))} */}
                                    <div className="flex justify-between text-lg pt-2">
                                        <span className="font-bold text-slate-900">Total Monthly</span>
                                        <div className="text-right">
                                            <span className="text-3xl font-extrabold text-primary block">₹{(selectedPricing?.price || 0) * quantity}</span>
                                            <span className="text-[10px] text-slate-400 block font-medium uppercase tracking-wider">Prices inclusive of GST</span>
                                        </div>
                                    </div>
                                </div>

                                <Link
                                    href={route('checkout', {
                                        variant: selectedVariant.id,
                                        package: selectedPricing?.id,
                                        quantity: quantity
                                    })}
                                    className="w-full bg-primary hover:bg-primary/95 text-white font-extrabold py-5 rounded-2xl shadow-xl shadow-primary/30 transition-all hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-3"
                                >
                                    Book Now
                                    <ArrowRight className="w-5 h-5" />
                                </Link>

                                <div className="flex items-center justify-center gap-2 pt-2">
                                    <Clock className="w-4 h-4 text-slate-400" />
                                    <p className="text-[11px] font-medium text-slate-500 uppercase tracking-widest">Typical delivery within 24-48 hours</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </MainLayout>
    );
}
