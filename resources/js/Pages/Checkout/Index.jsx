import React, { useState } from 'react';
import MainLayout from '@/Layouts/MainLayout';
import { MapPin, CreditCard, ShieldCheck, Truck, ArrowLeft, Plus, Minus, CheckCircle2, ChevronRight, Info, Zap, Store, Calendar, Wallet, Hammer, UserCheck, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Modal from '@/Components/Modal';
import { Head, Link, useForm, router } from '@inertiajs/react';
import { load } from '@cashfreepayments/cashfree-js';
import axios from 'axios';
import { useToast } from '@/hooks/use-toast';
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from "@/Components/ui/alert-dialog";

export default function Index({ checkoutData, addresses, pendingOrder }) {
    const { toast } = useToast();
    const [selectedAddressId, setSelectedAddressId] = useState(
        addresses.find(a => a.is_default)?.id || addresses[0]?.id || null
    );
    const [paymentMethod, setPaymentMethod] = useState('online');
    const [termsAccepted, setTermsAccepted] = useState(false);
    const [showTermsModal, setShowTermsModal] = useState(false);
    const [isPlacingOrder, setIsPlacingOrder] = useState(false);
    const [showPendingModal, setShowPendingModal] = useState(!!pendingOrder);

    const { data, setData, post, processing } = useForm({
        address_id: selectedAddressId,
        payment_method: 'online',
        variant_id: checkoutData.variant.id,
        package_id: checkoutData.package.id,
        quantity: checkoutData.quantity,
        selected_charges: checkoutData.charges.reduce((acc, charge) => {
            if (charge.type === 'mandatory' || charge.is_default) {
                acc[charge.code] = {
                    id: charge.id,
                    quantity: charge.min_unit || (charge.price_type === 'per_unit' ? 1 : 1),
                    selected: true,
                    price: charge.price,
                    price_type: charge.price_type,
                    min_unit: charge.min_unit || 1
                };
            }
            return acc;
        }, {}),
    });

    const monthlyTotal = checkoutData.package.monthly_price * data.quantity;
    const refundableDeposit = checkoutData.package.security_deposit * data.quantity;

    const calculateExtraChargesTotal = () => {
        return Object.values(data.selected_charges).reduce((total, item) => {
            if (item.selected) {
                return total + (item.price * item.quantity * data.quantity);
            }
            return total;
        }, 0);
    };

    const finalAmount = monthlyTotal + refundableDeposit + calculateExtraChargesTotal();

    const toggleTerms = (e) => {
        if (e) e.stopPropagation();
        if (!termsAccepted) {
            setShowTermsModal(true);
        } else {
            setTermsAccepted(false);
        }
    };

    const handleAcceptTerms = () => {
        setTermsAccepted(true);
        setShowTermsModal(false);
    };

    const handlePlaceOrder = async (e) => {
        e.preventDefault();
        setIsPlacingOrder(true);
        try {
            const res = await axios.post(route('order.store'), data);
            
            if (res.data.payment_session_id) {
                const cashfree = await load({ 
                    mode: import.meta.env.PROD ? "production" : "sandbox" 
                });

                cashfree.checkout({
                    paymentSessionId: res.data.payment_session_id,
                    redirectTarget: "_self",
                });
            } else {
                // For COD or other success scenarios that return a redirect
                // Laravel redirects via axios will follow the redirect and return the response data
                // We can check if the response was a redirect or just use the response URL
                if (res.request.responseURL) {
                    window.location.href = res.request.responseURL;
                }
            }
        } catch (err) {
            console.error('Order placement failed:', err);
            // If it's a validation error from Laravel, it might be in err.response.data.errors
            if (err.response?.data?.errors) {
                // You could potentially set these back into the useForm errors here if needed
                toast({
                    variant: 'destructive',
                    title: 'Order placement failed',
                    description: Object.values(err.response.data.errors).flat().join(', '),
                });
            } else if (err.response?.data?.error) {
                toast({
                    variant: 'destructive',
                    title: 'Order placement failed',
                    description: err.response.data.error,
                });
            } else {
                toast({
                    variant: 'destructive',
                    title: 'Order placement failed',
                    description: 'An unexpected error occurred while placing your order.',
                });
            }
        } finally {
            setIsPlacingOrder(false);
        }
    };

    return (
        <MainLayout>
            <Head title="Checkout" />

            <AlertDialog open={showPendingModal} onOpenChange={setShowPendingModal}>
                <AlertDialogContent className="rounded-[2rem] border-none shadow-2xl overflow-hidden p-0">
                    <div className="bg-gradient-to-br from-indigo-600 to-indigo-700 p-8 text-white relative">
                        <div className="relative z-10">
                            <div className="bg-white/20 w-12 h-12 rounded-2xl flex items-center justify-center mb-6 backdrop-blur-sm">
                                <CreditCard className="w-6 h-6 text-white" />
                            </div>
                            <AlertDialogTitle className="text-2xl font-black mb-2">Unfinished Payment Found</AlertDialogTitle>
                            <AlertDialogDescription className="text-indigo-100 font-medium">
                                You have a pending order (<span className="text-white font-bold">#{pendingOrder?.order_no}</span>) for <span className="text-white font-bold">{pendingOrder?.product_name}</span>. 
                                What would you like to do?
                            </AlertDialogDescription>
                        </div>
                        <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>
                    </div>
                    
                    <div className="p-8 bg-white flex flex-col gap-4">
                        <AlertDialogAction 
                            onClick={async () => {
                                try {
                                    const cashfree = await load({ 
                                        mode: import.meta.env.PROD ? "production" : "sandbox" 
                                    });
                                    cashfree.checkout({
                                        paymentSessionId: pendingOrder.payment_session_id,
                                        redirectTarget: "_self",
                                    });
                                } catch (err) {
                                    console.error('Direct payment failed:', err);
                                    router.get(route('order.receipt', pendingOrder?.order_no));
                                }
                            }}
                            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-black py-6 rounded-2xl shadow-lg shadow-indigo-100 transition-all active:scale-[0.98]"
                        >
                            Complete Previous Payment (₹{pendingOrder?.total_amount})
                        </AlertDialogAction>
                        
                        <div className="flex items-center gap-4">
                            <div className="h-px bg-slate-100 flex-1"></div>
                            <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">or</span>
                            <div className="h-px bg-slate-100 flex-1"></div>
                        </div>

                        <button 
                            onClick={() => {
                                router.post(route('order.discard', pendingOrder?.id), {}, {
                                    onSuccess: () => setShowPendingModal(false)
                                });
                            }}
                            className="w-full text-rose-600 font-bold text-sm hover:bg-rose-50 py-4 rounded-xl transition-colors"
                        >
                            Discard & Start New Order
                        </button>
                    </div>
                </AlertDialogContent>
            </AlertDialog>

            <div className="bg-[#F8FAFC] min-h-screen py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    {/* KYC Verification Gate Warning */}
                    {checkoutData.auth_user_kyc_status !== 'approved' && (
                        <motion.div
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="mb-8 bg-rose-50 border-2 border-rose-100 rounded-[2rem] p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl shadow-rose-100/20"
                        >
                            <div className="flex items-center gap-5 text-center md:text-left">
                                <div className="bg-rose-500 text-white p-4 rounded-2xl shadow-lg shadow-rose-200">
                                    <ShieldCheck className="w-8 h-8 font-black" />
                                </div>
                                <div>
                                    <h3 className="text-xl font-[950] text-rose-900 leading-tight">Identity Verification Required</h3>
                                    <p className="text-rose-600 font-bold text-sm mt-1">Please complete your KYC verification to proceed with this rental.</p>
                                </div>
                            </div>
                            <Link
                                href={route('profile.kyc')}
                                className="bg-rose-500 hover:bg-rose-600 text-white px-8 py-4 rounded-2xl font-[950] text-sm uppercase tracking-widest shadow-xl shadow-rose-200 transition-all hover:scale-105 active:scale-95 flex items-center gap-2"
                            >
                                <Zap className="w-4 h-4" />
                                Apply for KYC
                            </Link>
                        </motion.div>
                    )}

                    {/* Header Section */}
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
                        <div className="flex items-center gap-5">
                            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                                <button
                                    onClick={() => window.history.back()}
                                    className="bg-white p-3.5 rounded-2xl shadow-sm border border-slate-200 text-slate-400 hover:text-primary hover:border-primary/30 transition-all flex items-center justify-center"
                                >
                                    <ArrowLeft className="w-6 h-6" />
                                </button>
                            </motion.div>
                            <div>
                                <h1 className="text-4xl font-[900] text-slate-900 tracking-tight leading-none mb-2">Checkout</h1>
                                <div className="flex items-center gap-2 text-slate-400 font-bold text-sm uppercase tracking-widest leading-none">
                                    <span>Review Order</span>
                                    <ChevronRight className="w-4 h-4" />
                                    <span>Secure Payment</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
                        {/* Main Interaction Area */}
                        <div className="lg:col-span-8 space-y-8">

                            {/* Address Selection Section */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="bg-white rounded-[2.5rem] p-10 shadow-xl shadow-slate-200/40 border border-slate-100"
                            >
                                <div className="flex items-center justify-between mb-8">
                                    <div className="flex items-center gap-4">
                                        <div className="bg-primary/10 p-3.5 rounded-[1.25rem] text-primary">
                                            <MapPin className="w-6 h-6" />
                                        </div>
                                        <div>
                                            <h3 className="text-2xl font-[900] text-slate-900 leading-tight">Delivery Hub</h3>
                                            <p className="text-slate-400 font-bold text-xs uppercase tracking-widest mt-1">Select your preferred destination</p>
                                        </div>
                                    </div>
                                    <Link
                                        href={route('profile.address')}
                                        className="bg-slate-50 hover:bg-primary/5 text-slate-500 hover:text-primary px-5 py-2.5 rounded-xl font-black text-xs uppercase tracking-widest flex items-center gap-2 transition-all border border-slate-200 hover:border-primary/20"
                                    >
                                        <Plus className="w-4 h-4" strokeWidth={3} />
                                        Add New
                                    </Link>
                                </div>

                                {/* Delivery Policy Highlight */}
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className="mb-8 bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-100 rounded-3xl p-6 flex items-center gap-5 shadow-sm"
                                >
                                    <div className="bg-white p-3 rounded-2xl shadow-sm">
                                        <Truck className="w-6 h-6 text-blue-500" />
                                    </div>
                                    <div>
                                        <div className="flex items-center gap-2 mb-1">
                                            <span className="bg-blue-500 text-white text-[8px] font-black uppercase tracking-[0.2em] px-2 py-0.5 rounded-full">Policy Update</span>
                                            <h4 className="text-sm font-black text-slate-800 uppercase tracking-widest">Free Delivery</h4>
                                        </div>
                                        <p className="text-slate-500 text-xs font-bold leading-relaxed">
                                            Delivery is <span className="text-blue-600 font-black italic underline decoration-blue-200 decoration-2 underline-offset-2">FREE</span> for locations within 3km. Beyond 3km, a standard charge of ₹50/km applies.
                                        </p>
                                    </div>
                                </motion.div>

                                {addresses.length > 0 ? (
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                        <AnimatePresence mode="popLayout">
                                            {addresses.map((address) => (
                                                <motion.div
                                                    key={address.id}
                                                    whileHover={{ y: -4 }}
                                                    onClick={() => {
                                                        setSelectedAddressId(address.id);
                                                        setData('address_id', address.id);
                                                    }}
                                                    className={`relative p-7 rounded-3xl border-2 cursor-pointer transition-all duration-300
                                                    ${selectedAddressId === address.id
                                                            ? 'border-primary bg-primary/5 shadow-lg shadow-primary/5 ring-4 ring-primary/5'
                                                            : 'border-slate-100 bg-slate-50/30 hover:border-slate-200 hover:bg-slate-50'}`}
                                                >
                                                    <div className="flex justify-between items-start mb-4">
                                                        <span className={`text-[10px] font-black uppercase tracking-[0.15em] px-3 py-1 rounded-lg transition-colors
                                                        ${selectedAddressId === address.id ? 'bg-primary text-white' : 'bg-slate-100 text-slate-500'}`}>
                                                            {address.label}
                                                        </span>
                                                        {selectedAddressId === address.id && (
                                                            <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }}>
                                                                <CheckCircle2 className="w-6 h-6 text-primary" strokeWidth={2.5} />
                                                            </motion.div>
                                                        )}
                                                    </div>
                                                    <h4 className="font-black text-slate-900 text-lg mb-2 truncate">{address.full_name}</h4>
                                                    <p className="text-sm text-slate-500 leading-[1.6] font-medium min-h-[3rem]">
                                                        {address.address_line1}, {address.address_line2 && `${address.address_line2}, `}
                                                        {address.city}, {address.state} - {address.postal_code}
                                                    </p>
                                                    <div className="mt-5 flex items-center gap-2.5 pt-4 border-t border-slate-100/50">
                                                        <div className="w-2 h-2 rounded-full bg-emerald-500" />
                                                        <span className="text-xs font-black text-slate-400 uppercase tracking-widest">Verified Address</span>
                                                    </div>
                                                </motion.div>
                                            ))}
                                        </AnimatePresence>
                                    </div>
                                ) : (
                                    <div className="text-center py-16 bg-slate-50 rounded-[2rem] border-2 border-dashed border-slate-200 flex flex-col items-center">
                                        <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 mb-6 text-slate-300">
                                            <MapPin className="w-10 h-10" />
                                        </div>
                                        <h4 className="text-xl font-black text-slate-900 mb-2">Location Required</h4>
                                        <p className="text-slate-400 font-bold text-sm max-w-xs mx-auto mb-8">Please provide a delivery address to proceed with your rental.</p>
                                        <Link
                                            href={route('profile.address')}
                                            className="bg-primary text-white px-8 py-3.5 rounded-2xl font-black text-sm uppercase tracking-widest shadow-lg shadow-primary/30 hover:scale-105 transition-all"
                                        >
                                            Add New Home Address
                                        </Link>
                                    </div>
                                )}
                            </motion.div>

                            {/* Installation & Setup Extras Section */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.05 }}
                                className="bg-white rounded-[2.5rem] p-10 shadow-xl shadow-slate-200/40 border border-slate-100"
                            >
                                <div className="flex items-center gap-4 mb-8">
                                    <div className="bg-primary/10 p-3.5 rounded-[1.25rem] text-primary">
                                        <Hammer className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <h3 className="text-2xl font-[900] text-slate-900 leading-tight">Installation Extras</h3>
                                        <p className="text-slate-400 font-bold text-xs uppercase tracking-widest mt-1">Additional requirements for your setup</p>
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    {checkoutData.charges.map((charge) => {
                                        const isSelected = data.selected_charges[charge.code]?.selected;
                                        const currentQty = data.selected_charges[charge.code]?.quantity || 1;

                                        const toggleCharge = () => {
                                            if (charge.type === 'mandatory') return; // Prevent disabling mandatory charges
                                            const newCharges = { ...data.selected_charges };
                                            if (newCharges[charge.code]) {
                                                newCharges[charge.code].selected = !newCharges[charge.code].selected;
                                            } else {
                                                newCharges[charge.code] = {
                                                    id: charge.id,
                                                    quantity: charge.min_unit || 1,
                                                    selected: true,
                                                    price: charge.price,
                                                    price_type: charge.price_type,
                                                    min_unit: charge.min_unit || 1
                                                };
                                            }
                                            setData('selected_charges', newCharges);
                                        };

                                        const updateQty = (delta) => {
                                            const newCharges = { ...data.selected_charges };
                                            if (!newCharges[charge.code]) return;
                                            const minUnit = charge.min_unit || 1;
                                            newCharges[charge.code].quantity = Math.max(minUnit, newCharges[charge.code].quantity + delta);
                                            setData('selected_charges', newCharges);
                                        };

                                        if (charge.price_type === 'per_unit') {
                                            return (
                                                <div key={charge.id} className={`p-7 rounded-[2rem] border-2 border-slate-50 bg-slate-50/20 hover:border-slate-100 transition-all group ${charge.type === 'mandatory' ? 'ring-2 ring-primary/10' : ''}`}>
                                                    <div className="flex flex-col h-full justify-between gap-6">
                                                        <div className="flex items-start gap-4">
                                                            <div className="bg-white p-3.5 rounded-2xl shadow-sm group-hover:scale-110 transition-transform">
                                                                <Zap className="w-5 h-5 text-amber-500" />
                                                            </div>
                                                            <div>
                                                                <div className="flex items-center gap-2">
                                                                    <h4 className="font-[950] text-slate-900 leading-none">{charge.title}</h4>
                                                                    {charge.type === 'mandatory' && (
                                                                        <span className="text-[8px] bg-primary/10 text-primary px-1.5 py-0.5 rounded-full font-black uppercase tracking-widest">Mandatory</span>
                                                                    )}
                                                                </div>
                                                                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1">{charge.meta?.description || 'Additional Charge'}</p>
                                                            </div>
                                                        </div>

                                                        <div className="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm space-y-4">
                                                            <div className="flex items-center justify-between">
                                                                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Quantity</span>
                                                                <div className="flex items-center bg-slate-50 rounded-xl p-1 border border-slate-100">
                                                                    <button
                                                                        type="button"
                                                                        onClick={() => updateQty(-1)}
                                                                        className="w-8 h-8 flex items-center justify-center rounded-lg bg-white shadow-sm text-slate-600 hover:text-primary transition-colors disabled:opacity-50"
                                                                        disabled={currentQty <= (charge.min_unit || 1)}
                                                                    >
                                                                        <Minus className="w-3 h-3" strokeWidth={3} />
                                                                    </button>
                                                                    <span className="w-10 text-center text-sm font-black text-slate-900 tabular-nums">{currentQty}</span>
                                                                    <button
                                                                        type="button"
                                                                        onClick={() => updateQty(1)}
                                                                        className="w-8 h-8 flex items-center justify-center rounded-lg bg-white shadow-sm text-slate-600 hover:text-primary transition-colors"
                                                                    >
                                                                        <Plus className="w-3 h-3" strokeWidth={3} />
                                                                    </button>
                                                                </div>
                                                            </div>
                                                            <div className="flex justify-between items-center pt-2 border-t border-slate-50">
                                                                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Subtotal</span>
                                                                <span className="font-black text-slate-900">₹{(charge.price * currentQty * data.quantity).toLocaleString()}</span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            );
                                        }

                                        return (
                                            <div
                                                key={charge.id}
                                                onClick={toggleCharge}
                                                className={`p-7 rounded-[2rem] border-2 cursor-pointer transition-all duration-500 group relative overflow-hidden
                                                    ${isSelected
                                                        ? 'border-primary bg-primary/5 shadow-lg shadow-primary/5 ring-4 ring-primary/5'
                                                        : 'border-slate-50 bg-slate-50/20 hover:border-slate-100'}`}
                                            >
                                                <div className="flex flex-col h-full justify-between gap-6 relative z-10">
                                                    <div className="flex items-start gap-4">
                                                        <div className={`p-3.5 rounded-2xl transition-all group-hover:scale-110 ${isSelected ? 'bg-primary text-white shadow-lg shadow-primary/30' : 'bg-white text-slate-400 shadow-sm'}`}>
                                                            <Store className="w-5 h-5" />
                                                        </div>
                                                        <div>
                                                            <div className="flex items-center gap-2">
                                                                <h4 className="font-[950] text-slate-900 leading-none">{charge.title}</h4>
                                                                {charge.type === 'mandatory' && (
                                                                    <span className="text-[8px] bg-primary/10 text-primary px-1.5 py-0.5 rounded-full font-black uppercase tracking-widest">Mandatory</span>
                                                                )}
                                                            </div>
                                                            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1">{charge.meta?.description || 'Additional Charge'}</p>
                                                        </div>
                                                    </div>

                                                    <div className="flex justify-between items-end">
                                                        <div className="space-y-1">
                                                            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none">Charge</span>
                                                            <div className="flex items-center gap-2">
                                                                <span className={`text-2xl font-[950] transition-colors ${isSelected ? 'text-primary' : 'text-slate-900'}`}>₹{(charge.price * data.quantity).toLocaleString()}</span>
                                                                {isSelected && (
                                                                    <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }}>
                                                                        <CheckCircle2 className="w-4 h-4 text-primary" strokeWidth={3} />
                                                                    </motion.div>
                                                                )}
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className={`absolute -right-4 -bottom-4 opacity-[0.03] transition-opacity duration-700 ${isSelected ? 'opacity-10' : ''}`}>
                                                    <Store className="w-24 h-24 rotate-[-15deg]" />
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            </motion.div>

                            {/* Payment Method Section */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.1 }}
                                className="bg-white rounded-[2.5rem] p-10 shadow-xl shadow-slate-200/40 border border-slate-100"
                            >
                                <div className="flex items-center gap-4 mb-8">
                                    <div className="bg-primary/10 p-3.5 rounded-[1.25rem] text-primary">
                                        <CreditCard className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <h3 className="text-2xl font-[900] text-slate-900 leading-tight">Payment Method</h3>
                                        <p className="text-slate-400 font-bold text-xs uppercase tracking-widest mt-1">Encrypted and secure transactions</p>
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 gap-5">
                                    <div
                                        onClick={() => {
                                            setPaymentMethod('online');
                                            setData('payment_method', 'online');
                                        }}
                                        className={`group relative p-7 rounded-3xl border-2 cursor-pointer transition-all duration-300 overflow-hidden
                                            ${paymentMethod === 'online'
                                                ? 'border-primary bg-primary/5 shadow-lg shadow-primary/5 ring-4 ring-primary/5'
                                                : 'border-slate-100 bg-slate-50/30 hover:border-slate-200 hover:bg-slate-50'}`}
                                    >
                                        <div className="flex items-center justify-between mb-6">
                                            <div className={`p-4 rounded-2xl transition-colors ${paymentMethod === 'online' ? 'bg-primary text-white' : 'bg-white text-slate-400 shadow-sm'}`}>
                                                <Zap className="w-7 h-7" />
                                            </div>
                                            <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all 
                                                ${paymentMethod === 'online' ? 'border-primary bg-primary scale-110' : 'border-slate-200'}`}>
                                                {paymentMethod === 'online' && <div className="w-2.5 h-2.5 rounded-full bg-white shadow-sm" />}
                                            </div>
                                        </div>
                                        <h4 className="font-[900] text-slate-900 text-lg mb-1">Online Checkout</h4>
                                        <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">Credit Card, UPI, Netbanking</p>
                                        <div className="absolute -right-4 -bottom-4 opacity-5 group-hover:opacity-10 transition-opacity">
                                            <Zap className="w-24 h-24 rotate-[-15deg]" />
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        </div>

                        {/* Sidebar: Order Summary */}
                        <div className="lg:col-span-4 lg:sticky lg:top-10">
                            <motion.div
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                className="bg-white rounded-[2.5rem] p-10 shadow-2xl shadow-slate-200/50 border border-slate-100 flex flex-col gap-8"
                            >
                                <div>
                                    <h3 className="text-2xl font-[900] text-slate-900 border-b border-slate-50 pb-6 mb-8 flex items-center gap-3">
                                        Summary
                                        <span className="bg-slate-100 text-slate-400 text-[10px] px-2.5 py-1 rounded-lg font-black uppercase">Review</span>
                                    </h3>

                                    {/* Product Details Section */}
                                    <div className="bg-slate-50/50 rounded- [2rem] p-6 border border-slate-100/50 group">
                                        <div className="flex gap-5">
                                            <div className="bg-white w-24 h-24 rounded-2xl p-4 flex-shrink-0 border border-slate-200 shadow-sm flex items-center justify-center group-hover:scale-105 transition-transform duration-500">
                                                <img
                                                    src={checkoutData.variant.image}
                                                    alt={checkoutData.variant.name}
                                                    className="w-full h-full object-contain"
                                                />
                                            </div>
                                            <div className="flex-1 space-y-2">
                                                <h4 className="text-xl font-black text-slate-900 leading-tight line-clamp-2">{checkoutData.variant.product_name}</h4>
                                                <div className="flex flex-wrap gap-2 pt-1">
                                                    <span className="bg-primary/5 text-primary text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded-md border border-primary/10">
                                                        {checkoutData.variant.name}
                                                    </span>
                                                    <span className="bg-indigo-50 text-indigo-500 text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded-md border border-indigo-100 flex items-center gap-1.5">
                                                        <Store className="w-3 h-3" />
                                                        {checkoutData.variant.brand_name}
                                                    </span>
                                                </div>
                                                <div className="flex items-center gap-3 mt-3">
                                                    <span className="text-slate-400 font-bold text-[10px] uppercase">Tenure:</span>
                                                    <span className="text-slate-900 font-black text-xs group-hover:text-primary transition-colors">{checkoutData.package.tenure}</span>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Quantity Multiplier Control */}
                                        <div className="mt-8 pt-6 border-t border-slate-100 flex items-center justify-between">
                                            <span className="text-xs font-black text-slate-400 uppercase tracking-widest">Adjust Quantity</span>
                                            <div className="flex items-center bg-white rounded-2xl p-1.5 border-2 border-slate-100 shadow-sm">
                                                <motion.button
                                                    whileTap={{ scale: 0.9 }}
                                                    onClick={() => setData('quantity', Math.max(1, data.quantity - 1))}
                                                    className="w-10 h-10 flex items-center justify-center rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-600 transition-colors"
                                                >
                                                    <Minus className="w-4 h-4" strokeWidth={3} />
                                                </motion.button>
                                                <span className="w-12 text-center text-lg font-black text-slate-900 tabular-nums">{data.quantity}</span>
                                                <motion.button
                                                    whileTap={{ scale: 0.9 }}
                                                    onClick={() => setData('quantity', data.quantity + 1)}
                                                    className="w-10 h-10 flex items-center justify-center rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-600 transition-colors"
                                                >
                                                    <Plus className="w-4 h-4" strokeWidth={3} />
                                                </motion.button>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Detailed Cost Breakdown */}
                                <div className="space-y-5 px-2">
                                    <div className="flex justify-between items-center group">
                                        <span className="text-slate-400 font-bold text-sm tracking-tight group-hover:text-slate-600 transition-colors flex items-center gap-2">
                                            <div className="w-1.5 h-1.5 rounded-full bg-slate-200" />
                                            Monthly Rental
                                        </span>
                                        <span className="font-black text-slate-900 tabular-nums">₹{monthlyTotal.toLocaleString()}</span>
                                    </div>
                                    <div className="flex justify-between items-center group">
                                        <span className="text-slate-400 font-bold text-sm tracking-tight group-hover:text-slate-600 transition-colors flex items-center gap-2">
                                            <div className="w-1.5 h-1.5 rounded-full bg-emerald-200" />
                                            Security Deposit
                                        </span>
                                        <span className="font-black text-emerald-600 tabular-nums">₹{refundableDeposit.toLocaleString()}</span>
                                    </div>
                                    {/* Rendering Extra Charges in Summary */}
                                    {Object.entries(data.selected_charges).map(([code, item]) => {
                                        if (!item.selected) return null;
                                        const charge = checkoutData.charges.find(c => c.code === code);
                                        return (
                                            <div key={code} className="flex justify-between items-center group">
                                                <div className="flex flex-col">
                                                    <span className="text-slate-400 font-bold text-sm tracking-tight group-hover:text-slate-600 transition-colors flex items-center gap-2">
                                                        <div className="w-1.5 h-1.5 rounded-full bg-slate-200" />
                                                        {charge?.title}
                                                    </span>
                                                    <span className="text-[10px] text-slate-400 font-black uppercase tracking-widest ml-3.5 italic">
                                                        {item.quantity > 1 ? `${item.quantity} units ` : ''}
                                                        {data.quantity > 1 ? `x ${data.quantity} orders` : ''}
                                                    </span>
                                                </div>
                                                <div className="text-right">
                                                    <span className="font-black text-slate-900 tabular-nums">
                                                        ₹{(item.price * item.quantity * data.quantity).toLocaleString()}
                                                    </span>
                                                </div>
                                            </div>
                                        );
                                    })}
                                    <div className="flex justify-between items-center group pt-3 border-t border-slate-50">
                                        <span className="text-slate-400 font-bold text-sm tracking-tight flex items-center gap-2">
                                            <div className="w-1.5 h-1.5 rounded-full bg-slate-300" />
                                            GST (18%)
                                        </span>
                                        <span className="font-black text-slate-400 text-xs">Included</span>
                                    </div>
                                </div>

                                {/* Pay Now CTA Section */}
                                <div className="mt-4 space-y-6">
                                    <div className="bg-slate-900 rounded-[2rem] p-8 text-white relative overflow-hidden shadow-2xl shadow-slate-900/40">
                                        <div className="relative z-10 flex flex-col items-center">
                                            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-white/40 mb-2">Total Amount Payable</span>
                                            <div className="flex items-baseline gap-2">
                                                <span className="text-4xl font-[950] tracking-tighter">₹{finalAmount.toLocaleString()}</span>
                                            </div>
                                            <p className="text-[10px] text-white/30 font-bold uppercase tracking-widest mt-4 flex items-center gap-2">
                                                <ShieldCheck className="w-3 h-3" />
                                                Safe & Secure Rental Process
                                            </p>
                                        </div>
                                        {/* Decorative mesh */}
                                        <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 rounded-full blur-3xl -mr-16 -mt-16"></div>
                                        <div className="absolute bottom-0 left-0 w-32 h-32 bg-blue-500/10 rounded-full blur-3xl -ml-16 -mb-16"></div>
                                    </div>

                                    <div className="flex items-start gap-4 px-2 mb-8 group cursor-pointer" onClick={toggleTerms}>
                                        <div className={`mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border-2 transition-all duration-300 ${termsAccepted ? 'bg-primary border-primary shadow-lg shadow-primary/20' : 'border-slate-200 group-hover:border-slate-300 bg-white shadow-sm'}`}>
                                            {termsAccepted && <CheckCircle2 className="h-4 w-4 text-white" strokeWidth={3} />}
                                        </div>
                                        <label className="text-sm font-bold text-slate-600 leading-relaxed cursor-pointer select-none">
                                            I have read and agree to the <button type="button" onClick={(e) => { e.stopPropagation(); setShowTermsModal(true); }} className="text-primary hover:text-primary/80 transition-colors underline decoration-2 underline-offset-4 font-black">Terms & Conditions</button>, <Link href={route('privacy')} className="text-primary hover:text-primary/80 transition-colors underline decoration-2 underline-offset-4" onClick={(e) => e.stopPropagation()}>Privacy Policy</Link> and <Link href={route('refund')} className="text-primary hover:text-primary/80 transition-colors underline decoration-2 underline-offset-4" onClick={(e) => e.stopPropagation()}>Refund Policy</Link>.
                                        </label>
                                    </div>

                                    <motion.button
                                        whileHover={{ scale: 1.02 }}
                                        whileTap={{ scale: 0.98 }}
                                        onClick={handlePlaceOrder}
                                        disabled={!selectedAddressId || processing || isPlacingOrder || checkoutData.auth_user_kyc_status !== 'approved' || !termsAccepted}
                                        className={`w-full py-6 rounded-[2rem] font-[950] text-xl flex items-center justify-center gap-4 transition-all shadow-2xl relative group overflow-hidden
                                            ${!selectedAddressId || processing || isPlacingOrder || checkoutData.auth_user_kyc_status !== 'approved' || !termsAccepted
                                                ? 'bg-slate-100 text-slate-300 cursor-not-allowed border-2 border-slate-50'
                                                : 'bg-primary text-white shadow-primary/40 hover:shadow-primary/50'}`}
                                    >
                                        <div className="relative z-10 flex items-center gap-4">
                                            {processing || isPlacingOrder ? 'Confirming...' : 'Place Order Now'}
                                            <ArrowRight className="w-6 h-6 group-hover:translate-x-1.5 transition-transform" />
                                        </div>
                                        <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
                                    </motion.button>

                                    <div className="flex flex-col gap-4 pt-4">
                                        <div className="flex items-center justify-center gap-6">
                                            <div className="flex flex-col items-center gap-1.5">
                                                <div className="bg-emerald-50 p-2 rounded-xl border border-emerald-100">
                                                    <Truck className="w-5 h-5 text-emerald-600" />
                                                </div>
                                                <span className="text-[8px] font-black text-slate-400 uppercase tracking-widest whitespace-nowrap">Fast Delivery</span>
                                            </div>
                                            <div className="flex flex-col items-center gap-1.5">
                                                <div className="bg-blue-50 p-2 rounded-xl border border-blue-100">
                                                    <ShieldCheck className="w-5 h-5 text-blue-600" />
                                                </div>
                                                <span className="text-[8px] font-black text-slate-400 uppercase tracking-widest whitespace-nowrap">Secure Asset</span>
                                            </div>
                                            <div className="flex flex-col items-center gap-1.5">
                                                <div className="bg-amber-50 p-2 rounded-xl border border-amber-100">
                                                    <CreditCard className="w-5 h-5 text-amber-600" />
                                                </div>
                                                <span className="text-[8px] font-black text-slate-400 uppercase tracking-widest whitespace-nowrap">Cod Verified</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Terms & Conditions Modal */}
            <Modal show={showTermsModal} onClose={() => setShowTermsModal(false)} maxWidth="2xl">
                <div className="relative bg-white rounded-3xl overflow-hidden">
                    {/* Header */}
                    <div className="bg-slate-900 px-8 py-6 flex items-center justify-between">
                        <div>
                            <h2 className="text-2xl font-black text-white">Terms & Conditions</h2>
                            <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mt-1">Review before proceeding</p>
                        </div>
                        <button
                            onClick={() => setShowTermsModal(false)}
                            className="text-slate-400 hover:text-white transition-colors"
                        >
                            <X className="w-6 h-6" />
                        </button>
                    </div>

                    {/* Content */}
                    <div className="p-8 max-h-[60vh] overflow-y-auto custom-scrollbar">
                        <div className="space-y-10">
                            {[
                                {
                                    icon: <Calendar className="w-6 h-6 text-cyan-600" />,
                                    bg: 'bg-cyan-50',
                                    title: '1. Rental Period & Eligibility',
                                    content: 'The rental period begins from the date of installation. Customers must provide valid govt-issued ID. Minimum commitment is 3 months.'
                                },
                                {
                                    icon: <Wallet className="w-6 h-6 text-purple-600" />,
                                    bg: 'bg-purple-50',
                                    title: '2. Security Deposit',
                                    content: 'Refundable security deposit is required. It will be refunded within 5 working days post return inspection.'
                                },
                                {
                                    icon: <Hammer className="w-6 h-6 text-emerald-600" />,
                                    bg: 'bg-emerald-50',
                                    title: '3. Installation & Maintenance',
                                    content: 'Standard installation is chargeable. Maintenance is included. Ownership approval is required for structural changes.'
                                },
                                {
                                    icon: <UserCheck className="w-6 h-6 text-blue-600" />,
                                    bg: 'bg-blue-50',
                                    title: '4. Usage & Liability',
                                    content: 'Personal/office use only. No sub-letting or moving without consent. Provider not liable for external wiring issues.'
                                }
                            ].map((section, idx) => (
                                <div key={idx} className="flex gap-6 group">
                                    <div className={`shrink-0 w-12 h-12 rounded-2xl ${section.bg} flex items-center justify-center transition-transform group-hover:scale-110 duration-300`}>
                                        {section.icon}
                                    </div>
                                    <div className="space-y-2">
                                        <h3 className="text-lg font-black text-slate-900">{section.title}</h3>
                                        <p className="text-slate-500 text-sm leading-relaxed font-medium">
                                            {section.content}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Footer */}
                    <div className="p-8 bg-slate-50 border-t border-slate-100 flex gap-4">
                        <button
                            onClick={() => setShowTermsModal(false)}
                            className="flex-1 px-6 py-4 rounded-2xl bg-white text-slate-500 font-black text-sm uppercase tracking-widest border border-slate-200 hover:bg-slate-50 transition-all"
                        >
                            Review Later
                        </button>
                        <button
                            onClick={handleAcceptTerms}
                            className="flex-1 px-6 py-4 rounded-2xl bg-primary text-white font-black text-sm uppercase tracking-widest shadow-lg shadow-primary/20 hover:scale-105 transition-all"
                        >
                            Accept & Agree
                        </button>
                    </div>
                </div>
            </Modal>

            {/* Custom Print & Layout Overrides */}
            <style dangerouslySetInnerHTML={{
                __html: `
                @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@100;400;700;900&display=swap');
                body { font-family: 'Outfit', sans-serif; }
                .line-clamp-2 {
                    display: -webkit-box;
                    -webkit-line-clamp: 2;
                    -webkit-box-orient: vertical;
                    overflow: hidden;
                }
            ` }} />
        </MainLayout>
    );
}

function ArrowRight({ className }) {
    return <ChevronRight className={className} strokeWidth={3} />;
}
