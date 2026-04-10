import React from 'react';
import MainLayout from '@/Layouts/MainLayout';
import { Head, Link, router, useForm } from '@inertiajs/react';
import { load } from '@cashfreepayments/cashfree-js';
import axios from 'axios';
import {
    CheckCircle2, Package, MapPin, CreditCard, Printer,
    ArrowLeft, Calendar, ShieldCheck, Info, Truck,
    Download, Share2, ReceiptText, QrCode, XCircle,
    AlertCircle, ShieldAlert
} from 'lucide-react';

import ConfirmAction from '@/Components/ConfirmAction';
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from "@/components/ui/alert-dialog";

export default function Receipt({ order }) {
    const [showCancelModal, setShowCancelModal] = React.useState(false);

    const handleCancel = () => {
        setShowCancelModal(false);
        router.post(route('order.cancel', order.order_no));
    };

    const handlePrint = () => {
        window.print();
    }

    const otpForm = useForm({
        otp: '',
    });
    const [showOtpModal, setShowOtpModal] = React.useState(false);
    const [selectedPayment, setSelectedPayment] = React.useState(null);
    const [isVerifying, setIsVerifying] = React.useState(false);

    const handlePayClick = (payment) => {
        router.post(route('payment.otp.send', payment.id), {}, {
            onSuccess: () => {
                setSelectedPayment(payment);
                setShowOtpModal(true);
            }
        });
    };

    const handleVerifyOtp = async (e) => {
        if (e) e.preventDefault();
        setIsVerifying(true);
        otpForm.clearErrors();
        
        try {
            const res = await axios.post(route('payment.otp.verify', selectedPayment.id), {
                otp: otpForm.data.otp
            });

            if (res.data.payment_session_id) {
                const cashfree = await load({ mode: import.meta.env.PROD ? "production" : "sandbox" });

                cashfree.checkout({
                    paymentSessionId: res.data.payment_session_id,
                    redirectTarget: "_self",
                });
            }
        } catch (err) {
            console.error('OTP Verification failed:', err);
            if (err.response?.data?.errors) {
                otpForm.setError(err.response.data.errors);
            } else if (err.response?.data?.error) {
                otpForm.setError('otp', err.response.data.error);
            } else {
                otpForm.setError('otp', 'An unexpected error occurred.');
            }
        } finally {
            setIsVerifying(false);
        }
    };



    const getStatusConfig = (status) => {
        const configs = {
            draft: {
                label: 'Draft',
                badge: "bg-slate-50 text-slate-700 border-slate-100",
                iconBg: "bg-slate-100",
                iconColor: "text-slate-600",
                icon: CheckCircle2
            },
            payment_completed: {
                label: 'Payment Completed',
                badge: "bg-blue-50 text-blue-700 border-blue-100",
                iconBg: "bg-blue-100",
                iconColor: "text-blue-600",
                icon: CreditCard
            },
            approved: {
                label: 'Approved',
                badge: "bg-emerald-50 text-emerald-700 border-emerald-100",
                iconBg: "bg-emerald-100",
                iconColor: "text-emerald-600",
                icon: CheckCircle2
            },
            installed: {
                label: 'Installed',
                badge: "bg-cyan-50 text-cyan-700 border-cyan-100",
                iconBg: "bg-cyan-100",
                iconColor: "text-cyan-600",
                icon: Package
            },
            active: {
                label: 'Active',
                badge: "bg-green-50 text-green-700 border-green-100",
                iconBg: "bg-green-100",
                iconColor: "text-green-600",
                icon: CheckCircle2
            },
            completed: {
                label: 'Completed',
                badge: "bg-slate-50 text-slate-500 border-slate-100",
                iconBg: "bg-slate-100",
                iconColor: "text-slate-400",
                icon: CheckCircle2
            },
            cancelled: {
                label: 'Cancelled',
                badge: "bg-rose-50 text-rose-700 border-rose-100",
                iconBg: "bg-rose-100",
                iconColor: "text-rose-600",
                icon: XCircle
            },
            rejected: {
                label: 'Rejected',
                badge: "bg-orange-50 text-orange-700 border-orange-100",
                iconBg: "bg-orange-100",
                iconColor: "text-orange-600",
                icon: AlertCircle
            },
        };
        return configs[status.toLowerCase()] || configs.draft;
    };

    const getProgressSteps = (status) => {
        const s = status.toLowerCase();
        const happyPath = ['draft', 'payment_completed', 'approved', 'installed', 'active', 'completed'];
        const currentIdx = happyPath.indexOf(s);

        const steps = [
            { label: 'Confirmed', icon: CheckCircle2, active: currentIdx >= 0 || s === 'cancelled' || s === 'rejected' },
            { label: 'Processing', icon: Package, active: currentIdx >= 2 },
            { label: 'Installed', icon: Truck, active: currentIdx >= 3 },
            { label: 'Active', icon: ShieldCheck, active: currentIdx >= 4 },
        ];

        if (s === 'cancelled' || s === 'rejected') {
            const firstInactiveIdx = steps.findIndex(step => !step.active);
            if (firstInactiveIdx !== -1) {
                steps[firstInactiveIdx] = {
                    label: s === 'cancelled' ? 'Cancelled' : 'Rejected',
                    icon: s === 'cancelled' ? XCircle : AlertCircle,
                    active: true,
                    isError: true
                };
                return steps.slice(0, firstInactiveIdx + 1);
            }
        }

        return steps;
    };

    const statusConfig = getStatusConfig(order.status);
    const StatusIcon = statusConfig.icon;
    const progressSteps = getProgressSteps(order.status);

    const firstUnpaidIndex = (order.status.toLowerCase() === 'cancelled' || order.status.toLowerCase() === 'rejected') 
        ? -1 
        : order.payments?.findIndex(p => p.status !== 'paid' && p.status !== 'cancelled');

    return (
        <MainLayout>
            <Head title={`Order Receipt #${order.order_no}`} />

            {/* Web-Only View (Hidden during print) */}
            <div id="web-only-view" className="bg-[#f8fafc] min-h-screen py-10 print:hidden overflow-x-hidden">
                <div className="max-w-5xl mx-auto px-4 sm:px-6">

                    {/* Top Action Bar */}
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 print:hidden">
                        <div>
                            <button
                                onClick={() => window.history.back()}
                                className="group flex items-center gap-2 text-slate-500 hover:text-indigo-600 transition-all font-semibold text-sm"
                            >
                                <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
                                Go Back
                            </button>
                        </div>
                        <div className="flex items-center gap-3">
                            <button className="flex items-center gap-2 bg-white px-4 py-2.5 rounded-xl shadow-sm border border-slate-200 hover:bg-slate-50 transition-all font-bold text-xs text-slate-700">
                                <Share2 className="w-4 h-4" />
                                Share
                            </button>
                            <button
                                onClick={handlePrint}
                                className="flex items-center gap-2 bg-indigo-600 px-5 py-2.5 rounded-xl shadow-lg shadow-indigo-200 hover:bg-indigo-700 text-white transition-all font-bold text-xs"
                            >
                                <Printer className="w-4 h-4" />
                                Download PDF
                            </button>
                            {['draft', 'payment_completed', 'approved'].includes(order.status.toLowerCase()) && (
                                <button
                                    onClick={() => setShowCancelModal(true)}
                                    className="flex items-center gap-2 bg-rose-50 px-5 py-2.5 rounded-xl shadow-sm border border-rose-100 hover:bg-rose-100 text-rose-600 transition-all font-bold text-xs"
                                >
                                    <XCircle className="w-4 h-4" />
                                    Cancel Order
                                </button>
                            )}
                        </div>
                    </div>

                    <ConfirmAction
                        open={showCancelModal}
                        onOpenChange={setShowCancelModal}
                        onConfirm={handleCancel}
                        title="Cancel Order?"
                        description="Are you sure you want to cancel this order? This will release all assigned inventory units. This action cannot be undone."
                        confirmText="Yes, Cancel Order"
                    />

                    <AlertDialog open={showOtpModal} onOpenChange={setShowOtpModal}>
                        <AlertDialogContent className="rounded-2xl">
                            <AlertDialogHeader>
                                <AlertDialogTitle>Verify Payment</AlertDialogTitle>
                                <AlertDialogDescription asChild>
                                    <div>
                                        <p className="mb-4">
                                            Enter the 6-digit OTP sent to your email to verify payment for {selectedPayment?.type === 'booking' ? 'Booking' : `Month ${selectedPayment?.month_number} Rent`}.
                                        </p>
                                        <input 
                                            type="text" 
                                            maxLength={6}
                                            className="w-full border-slate-200 rounded-xl shadow-sm text-center text-3xl font-black tracking-[0.5em] py-4"
                                            placeholder="000000"
                                            value={otpForm.data.otp}
                                            onChange={e => otpForm.setData('otp', e.target.value.replace(/\D/g, ''))}
                                        />
                                        {otpForm.errors.otp && <p className="text-rose-500 text-xs mt-2 font-bold">{otpForm.errors.otp}</p>}
                                    </div>
                                </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                                <AlertDialogCancel className="rounded-xl">Cancel</AlertDialogCancel>
                                <AlertDialogAction
                                    onClick={(e) => {
                                        e.preventDefault();
                                        handleVerifyOtp();
                                    }}
                                    disabled={isVerifying || otpForm.data.otp.length !== 6}
                                    className="rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white"
                                >
                                    {isVerifying ? "Verifying..." : "Verify & Pay"}
                                </AlertDialogAction>
                            </AlertDialogFooter>
                        </AlertDialogContent>
                    </AlertDialog>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                        {/* Left Column: Main Info (2/3 width) */}
                        <div className="lg:col-span-2 space-y-6">

                            {/* Success Card */}
                            <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-slate-100 relative overflow-hidden print:hidden">
                                <div className="relative z-10 flex items-start justify-between">
                                    <div>
                                        <div className="flex items-center gap-3 mb-4">

                                            <div className={`${statusConfig.iconBg} p-2 rounded-lg`}>
                                                <StatusIcon className={`w-6 h-6 ${statusConfig.iconColor}`} />
                                            </div>
                                            <span className={`${statusConfig.badge} px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border`}>
                                                Order {statusConfig.label}
                                            </span>

                                        </div>
                                        <h1 className="text-3xl font-black text-slate-900 mb-2">Thank you for your rental!</h1>
                                        <p className="text-slate-500 font-medium">Order <span className="text-slate-900 font-bold">#{order.order_no}</span> • Placed on {order.date}</p>
                                    </div>
                                    <div className="hidden sm:block text-right">
                                        <QrCode className="w-16 h-16 text-slate-200" strokeWidth={1.5} />
                                        <p className="text-[10px] text-slate-400 font-bold mt-1 uppercase">Scan to Track</p>
                                    </div>
                                </div>

                                {/* Order Progress Tracker */}
                                <div className="mt-10 pt-8 border-t border-slate-50">
                                    <div className="flex items-center justify-between relative">
                                        <div className="absolute top-1/2 left-0 w-full h-0.5 bg-slate-100 -translate-y-1/2 z-0"></div>
                                        {progressSteps.map((step, i) => (
                                            <div key={i} className="relative z-10 flex flex-col items-center gap-2">
                                                <div className={`p-2 rounded-full ${step.isError
                                                    ? 'bg-rose-600 text-white shadow-md shadow-rose-100'
                                                    : step.active
                                                        ? 'bg-indigo-600 text-white shadow-md shadow-indigo-100'
                                                        : 'bg-white text-slate-300 border border-slate-200'
                                                    }`}>
                                                    <step.icon className="w-4 h-4" />
                                                </div>
                                                <span className={`text-[10px] font-black uppercase tracking-tighter ${step.isError
                                                    ? 'text-rose-600'
                                                    : step.active
                                                        ? 'text-indigo-600'
                                                        : 'text-slate-400'
                                                    }`}>
                                                    {step.label}
                                                </span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            {/* Product & Assigned Units */}
                            <div className="bg-white rounded-[2rem] shadow-sm border border-slate-100 overflow-hidden">
                                <div className="p-8">
                                    <h3 className="text-sm font-black uppercase tracking-widest text-slate-400 mb-6 flex items-center gap-2">
                                        <Package className="w-4 h-4" />
                                        Rental Items
                                    </h3>

                                    <div className="flex flex-col md:flex-row gap-8 items-start">
                                        <div className="w-full md:w-32 h-32 bg-slate-50 rounded-2xl p-4 border border-slate-100 flex items-center justify-center group hover:border-indigo-200 transition-colors">
                                            <img src={order.product.image} alt={order.product.name} className="w-full h-full object-contain" />
                                        </div>
                                        <div className="flex-1">
                                            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                                                <div>
                                                    <p className="text-2xl font-black text-slate-900 leading-tight mb-1">{order.product.name}</p>
                                                    <p className="text-indigo-600 font-bold text-sm tracking-wide uppercase">{order.product.variant}</p>
                                                </div>
                                                <div className="flex gap-2">
                                                    <span className="bg-slate-100 text-slate-600 px-3 py-1.5 rounded-lg text-xs font-bold border border-slate-200">
                                                        {order.product.tenure} Months
                                                    </span>
                                                    <span className="bg-slate-100 text-slate-600 px-3 py-1.5 rounded-lg text-xs font-bold border border-slate-200">
                                                        Qty: {order.units}
                                                    </span>
                                                </div>
                                            </div>

                                            {/* Assigned Units Grid */}
                                            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
                                                {order.assigned_units.map((unit, idx) => (
                                                    <div key={idx} className="flex items-center justify-between p-4 rounded-xl bg-slate-50/50 border border-slate-100">
                                                        <div>
                                                            <p className="text-[10px] text-slate-400 font-bold uppercase mb-0.5">Asset Tag</p>
                                                            <p className="font-mono text-xs font-bold text-slate-700">{unit.serial_number}</p>
                                                            <p className="font-mono text-xs font-bold text-slate-700">{unit.brand}</p>
                                                            {/* <p className="font-mono text-xs font-bold text-slate-700">{unit.model}</p> */}
                                                        </div>
                                                        <span className="text-[9px] font-black px-2 py-1 rounded bg-white text-indigo-600 uppercase border border-slate-200 shadow-sm">
                                                            {unit.condition}
                                                        </span>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Payment Installment Progress */}
                            {order.payments && order.payments.length > 0 && (
                                <div className="bg-white rounded-[2rem] shadow-sm border border-slate-100 overflow-hidden">
                                    <div className="p-8">
                                        <div className="flex items-center justify-between mb-8">
                                            <h3 className="text-sm font-black uppercase tracking-widest text-slate-400 flex items-center gap-2">
                                                <Calendar className="w-4 h-4" />
                                                Payment Timeline
                                            </h3>
                                            <div className="flex items-center gap-2">
                                                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                                                    {order.payments.filter(p => p.status === 'paid').length} / {order.payments.length} Paid
                                                </span>
                                            </div>
                                        </div>

                                        {/* Progress Bar */}
                                        <div className="mb-10">
                                            <div className="h-3 w-full bg-slate-100 rounded-full overflow-hidden flex p-0.5 border border-slate-50">
                                                <div 
                                                    className="h-full bg-indigo-600 rounded-full transition-all duration-1000 ease-out shadow-sm shadow-indigo-100" 
                                                    style={{ width: `${(order.payments.filter(p => p.status === 'paid').length / order.payments.length) * 100}%` }}
                                                />
                                            </div>
                                            <div className="flex justify-between mt-3 px-1">
                                                <span className="text-[10px] font-black uppercase tracking-widest text-indigo-600">Booking Paid</span>
                                                <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Tenure Completion</span>
                                            </div>
                                        </div>

                                        {/* Installment Grid/Timeline */}
                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                            {order.payments.map((payment, idx) => {
                                                const isNextDue = idx === firstUnpaidIndex;
                                                return (
                                                <div key={idx} className={`p-4 rounded-2xl border transition-all ${
                                                    payment.status === 'paid' 
                                                        ? 'bg-emerald-50/30 border-emerald-100' 
                                                        : payment.status === 'cancelled'
                                                            ? 'bg-rose-50/30 border-rose-100 opacity-75'
                                                            : 'bg-white border-slate-100'
                                                }`}>
                                                    <div className="flex items-center justify-between gap-4">
                                                        <div className="flex items-center gap-3">
                                                            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-black ${
                                                                payment.status === 'paid' 
                                                                    ? 'bg-emerald-100 text-emerald-600' 
                                                                    : payment.status === 'cancelled'
                                                                        ? 'bg-rose-100 text-rose-600'
                                                                        : 'bg-slate-100 text-slate-400'
                                                            }`}>
                                                                {payment.month_number || 'B'}
                                                            </div>
                                                            <div>
                                                                <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-0.5">
                                                                    {payment.type === 'booking' ? 'Initial Booking' : `Month ${payment.month_number} Rent`}
                                                                </p>
                                                                <p className={`text-sm font-bold ${payment.status === 'cancelled' ? 'text-slate-400 line-through' : 'text-slate-800'}`}>
                                                                    ₹{parseFloat(payment.amount).toLocaleString()}
                                                                </p>
                                                            </div>
                                                        </div>
                                                        <div className="text-right">
                                                            <p className="text-[9px] font-black uppercase tracking-tighter text-slate-400 mb-1">
                                                                {payment.status === 'paid' ? 'Paid On' : payment.status === 'cancelled' ? 'Cancelled' : 'Due On'}
                                                            </p>
                                                            <p className={`text-[10px] font-bold ${
                                                                payment.status === 'paid' ? 'text-emerald-600' : payment.status === 'cancelled' ? 'text-rose-600' : 'text-slate-600'
                                                            }`}>
                                                                {payment.status === 'paid' ? payment.paid_at : payment.due_date}
                                                            </p>
                                                        </div>
                                                    </div>
                                                    
                                                    {isNextDue && (
                                                        <div className="mt-4 pt-4 border-t border-slate-100">
                                                            <button 
                                                                onClick={() => handlePayClick(payment)}
                                                                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2.5 rounded-xl text-xs transition-colors shadow-sm shadow-indigo-200"
                                                            >
                                                                Pay Now
                                                            </button>
                                                        </div>
                                                    )}
                                                </div>
                                            )})}
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Trust Footer Section */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 print:hidden">
                                <div className="bg-indigo-50/50 rounded-2xl p-5 border border-indigo-100 flex items-center gap-4">
                                    <div className="bg-indigo-100 p-2.5 rounded-xl text-indigo-600">
                                        <ShieldCheck className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <p className="text-sm font-bold text-indigo-900">Damage Protection</p>
                                        <p className="text-xs text-indigo-700/70">Your rental includes basic accidental coverage.</p>
                                    </div>
                                </div>
                                <div className="bg-emerald-50/50 rounded-2xl p-5 border border-emerald-100 flex items-center gap-4">
                                    <div className="bg-emerald-100 p-2.5 rounded-xl text-emerald-600">
                                        <Info className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <p className="text-sm font-bold text-emerald-900">Free Maintenance</p>
                                        <p className="text-xs text-emerald-700/70">Contact us for on-site repairs within 24 hours.</p>
                                    </div>
                                </div>
                            </div>

                        </div>

                        {/* Right Column: Billing & Delivery (1/3 width) */}
                        <div className="space-y-6">

                            {/* Billing Summary */}
                            <div className="bg-slate-900 rounded-[2rem] p-8 text-white shadow-xl shadow-slate-200 relative overflow-hidden">
                                <h3 className="text-xs font-black uppercase tracking-[0.2em] text-slate-400 mb-8 flex items-center gap-2">
                                    <ReceiptText className="w-4 h-4 text-indigo-400" />
                                    Payment Details
                                </h3>

                                <div className="space-y-5 relative z-10">
                                    <div className="flex justify-between items-center">
                                        <span className="text-slate-400 text-sm">Monthly Rent</span>
                                        <span className="font-bold">₹{order.monthly_price * order.units}</span>
                                    </div>
                                    <div className="flex justify-between items-center">
                                        <span className="text-slate-400 text-sm">Security Deposit</span>
                                        <span className="font-bold">₹{order.security_deposit * order.units}</span>
                                    </div>
                                    <div className="flex justify-between items-center">
                                        <span className="text-slate-400 text-sm">Delivery Fee</span>
                                        <span className="text-emerald-400 font-bold uppercase text-xs tracking-widest">Free</span>
                                    </div>

                                    {order.charges && order.charges.length > 0 && (
                                        <div className="pt-4 space-y-3 border-t border-white/5">
                                            <p className="text-[10px] font-black uppercase tracking-widest text-indigo-400">Installation Extras</p>
                                            {order.charges.map((charge, idx) => (
                                                <div key={idx} className="flex justify-between items-start">
                                                    <div className="flex flex-col">
                                                        <span className="text-slate-300 text-sm font-bold">{charge.title}</span>
                                                        {charge.meta?.quantity && (
                                                            <span className="text-[10px] text-slate-500 font-bold uppercase">
                                                                Qty: {charge.meta.quantity} units {charge.meta.order_quantity > 1 ? `× ${charge.meta.order_quantity} orders` : ''}
                                                            </span>
                                                        )}
                                                    </div>
                                                    <span className="font-bold text-slate-200">₹{parseFloat(charge.amount).toLocaleString()}</span>
                                                </div>
                                            ))}
                                        </div>
                                    )}

                                    <div className="pt-5 mt-5 border-t border-white/10">
                                        <div className="flex justify-between items-end">
                                            <div>
                                                <p className="text-[10px] font-black uppercase tracking-widest text-indigo-400 mb-1">Total Paid</p>
                                                <p className="text-4xl font-black tracking-tighter">₹{order.total_amount}</p>
                                            </div>
                                            <div className="bg-white/10 px-3 py-1 rounded text-[10px] font-bold uppercase mb-1">
                                                {order.payment_mode}
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Abstract background circles */}
                                <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-indigo-500/10 rounded-full blur-3xl print:hidden"></div>
                            </div>

                            {/* Delivery Address */}
                            <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-slate-100 print:p-4 print:rounded-xl">
                                <h3 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-6 flex items-center gap-2">
                                    <MapPin className="w-4 h-4 text-indigo-600" />
                                    Delivery To
                                </h3>
                                <div>
                                    <p className="font-black text-slate-900 text-lg mb-2">{order.address.full_name}</p>
                                    <p className="text-slate-500 text-sm leading-relaxed font-medium">
                                        {order.address.address_line1}<br />
                                        {order.address.address_line2 && `${order.address.address_line2}, `}
                                        {order.address.city}, {order.address.state} - {order.address.postal_code}
                                    </p>
                                    <div className="mt-6 pt-6 border-t border-slate-50 flex items-center justify-between">
                                        <div className="text-xs">
                                            <p className="text-slate-400 font-bold uppercase mb-1">Phone</p>
                                            <p className="text-slate-900 font-bold">{order.address.phone}</p>
                                        </div>
                                        <div className="text-right text-xs">
                                            <p className="text-slate-400 font-bold uppercase mb-1">ETA</p>
                                            <p className="text-emerald-600 font-black">24-48 Hours</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Support CTA */}
                            <div className="p-6 text-center print:hidden">
                                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Need help with this order?</p>
                                <a href="tel:+919876543210" className="inline-flex items-center gap-2 text-indigo-600 font-black text-sm hover:underline">
                                    Contact Support Team
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* Consolidated Terms & Policies Section */}
                    <div className="mt-8 bg-white rounded-[2rem] p-10 shadow-sm border border-slate-100 print:p-6 print:rounded-xl print:mt-4 print:border-slate-200">
                        <div className="flex items-center gap-4 mb-8 print:mb-4">
                            <div className="bg-slate-100 p-3.5 rounded-[1.25rem] text-slate-600 print:p-2 print:rounded-lg">
                                <ShieldAlert className="w-6 h-6 print:w-4 print:h-4" />
                            </div>
                            <div>
                                <h3 className="text-2xl font-[900] text-slate-900 leading-tight print:text-lg">Terms & Policies</h3>
                                <p className="text-slate-400 font-bold text-xs uppercase tracking-widest mt-1 print:text-[8px]">Agreed and verified by user</p>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 print:gap-6 print:grid-cols-2">
                            {/* Rental & Usage Terms */}
                            <div className="space-y-6 print:space-y-3">
                                <h4 className="text-xs font-black uppercase tracking-widest text-indigo-600 bg-indigo-50 px-3 py-1.5 rounded-lg inline-block print:text-[8px] print:py-1">Rental Terms</h4>
                                <div className="space-y-4 print:space-y-2">
                                    {[
                                        'Minimum commitment period is 3 months from installation.',
                                        'Equipment for personal/office use only; no sub-letting allowed.',
                                        'Refundable security deposit returned within 5 days of pickup.',
                                        'Maintenance and on-site support included in monthly rent.'
                                    ].map((point, i) => (
                                        <div key={i} className="flex items-start gap-3 print:gap-2">
                                            <div className="mt-1 bg-emerald-100 text-emerald-600 p-0.5 rounded-full print:p-0">
                                                <CheckCircle2 className="w-3 h-3 print:w-2 print:h-2" strokeWidth={3} />
                                            </div>
                                            <p className="text-sm text-slate-600 font-medium leading-relaxed print:text-[9px] print:leading-tight">{point}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Cancellation & Refund Policy */}
                            <div className="space-y-6 print:space-y-3">
                                <h4 className="text-xs font-black uppercase tracking-widest text-rose-600 bg-rose-50 px-3 py-1.5 rounded-lg inline-block print:text-[8px] print:py-1">Cancellation & Returns</h4>
                                <div className="space-y-4 print:space-y-2">
                                    {[
                                        'Full refund if cancelled 48 hours before installation.',
                                        '50% deduction if cancelled within 24 hours of installation.',
                                        'Early termination results in deposit forfeiture.',
                                        'Security refund post inspection for damages.',
                                        'Installation and piping charges are non-refundable.'
                                    ].map((point, i) => (
                                        <div key={i} className="flex items-start gap-3 print:gap-2">
                                            <div className="mt-1 bg-emerald-100 text-emerald-600 p-0.5 rounded-full print:p-0">
                                                <CheckCircle2 className="w-3 h-3 print:w-2 print:h-2" strokeWidth={3} />
                                            </div>
                                            <p className="text-sm text-slate-600 font-medium leading-relaxed print:text-[9px] print:leading-tight">{point}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Signature Section - Visible for Print mostly */}
                        <div className="hidden print:grid grid-cols-2 gap-20 mt-16 pb-10">
                            <div className="border-t-2 border-slate-900 pt-4 text-center">
                                <p className="text-xs font-black uppercase tracking-[0.2em] text-slate-900">Customer Signature</p>
                                <p className="text-[10px] text-slate-400 font-bold mt-1 uppercase">{order.address.full_name}</p>
                            </div>
                            <div className="border-t-2 border-slate-900 pt-4 text-center">
                                <p className="text-xs font-black uppercase tracking-[0.2em] text-slate-900">Authorized Signatory</p>
                                <p className="text-[10px] text-slate-400 font-bold mt-1 uppercase">For Rentnest Technologies</p>
                            </div>
                        </div>
                        
                        <div className="mt-10 pt-8 border-t border-slate-50 flex items-center justify-center gap-3 opacity-50 print:mt-4 print:pt-4">
                            <div className="h-px bg-slate-200 flex-1" />
                            <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.4em] print:text-[8px]">Digitally Signed & Accepted</span>
                            <div className="h-px bg-slate-200 flex-1" />
                        </div>
                    </div>

                    {/* Footer Credits */}
                    <div className="mt-12 mb-8 text-center text-[10px] text-slate-400 font-black uppercase tracking-[0.3em]">
                        Rentnest Lifestyle Technologies • {new Date().getFullYear()}
                    </div>
                </div>
            </div>

            {/* Print-Only Utilitarian Receipt (Visible only during print) */}
            <div id="print-receipt" className="hidden print:block bg-white p-0 text-slate-900 font-sans text-[10pt] leading-tight max-w-4xl mx-auto">
                {/* Branded Header matched to image with Logo */}
                <div className="border-b-4 border-slate-900 pb-4 mb-6 flex justify-between items-center">
                    <div className="flex items-center gap-4">
                        <img src="/images/logo.png" className="w-16 h-16 object-contain" alt="Rentnest Logo" />
                        <div>
                            <h1 className="text-4xl font-[900] tracking-tight uppercase text-slate-900 leading-none">RENTNEST</h1>
                            <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.1em] mt-1.5 font-sans">
                                Lifestyle Technologies <span className="mx-1">•</span> Rental Receipt
                            </p>
                        </div>
                    </div>
                    <div className="text-right">
                        <p className="text-base font-black text-slate-900 leading-none mb-1">Invoice No: #{order.order_no}</p>
                        <p className="text-[10px] font-bold text-slate-600 tracking-tight">
                            Date: {new Date(order.date || order.created_at).toLocaleString('en-US', { 
                                month: 'long', 
                                day: 'numeric', 
                                year: 'numeric', 
                                hour: 'numeric', 
                                minute: '2-digit', 
                                hour12: true 
                            }).toLowerCase().replace(' at', ',')}
                        </p>
                    </div>
                </div>

                {/* Customer & Order summary */}
                <div className="grid grid-cols-2 gap-8 mb-6">
                    <div>
                        <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2 underline decoration-slate-200 underline-offset-4">Customer Details</h4>
                        <p className="text-sm font-black text-slate-900">{order.address.full_name}</p>
                        <p className="text-[11px] font-medium text-slate-600 mt-1">
                            {order.address.address_line1}, {order.address.address_line2 && `${order.address.address_line2}, `}
                            {order.address.city}, {order.address.state} - {order.address.postal_code}
                        </p>
                        <p className="text-[11px] font-bold text-slate-900 mt-1">Ph: {order.address.phone}</p>
                    </div>
                    <div>
                        <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2 underline decoration-slate-200 underline-offset-4">Order Summary</h4>
                        <div className="space-y-1">
                            <p className="text-[11px] flex justify-between"><span className="text-slate-500">Rental Type:</span> <span className="font-bold text-slate-900">{order.product.variant}</span></p>
                            <p className="text-[11px] flex justify-between"><span className="text-slate-500">Tenure:</span> <span className="font-bold text-slate-900">{order.product.tenure}</span></p>
                            <p className="text-[11px] flex justify-between"><span className="text-slate-500">Payment Mode:</span> <span className="font-bold text-slate-900 uppercase tracking-wider">{order.payment_mode}</span></p>
                            <p className="text-[11px] flex justify-between"><span className="text-slate-500">Status:</span> <span className="font-bold text-slate-900 uppercase tracking-wider">{order.status}</span></p>
                        </div>
                    </div>
                </div>

                {/* Product & Assets Table */}
                <div className="mb-6">
                    <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2 underline decoration-slate-200 underline-offset-4">Rental Assets</h4>
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-slate-50 text-[10px] font-black uppercase tracking-widest text-slate-500 border-y border-slate-200">
                                <th className="py-2 px-3">Item Description</th>
                                <th className="py-2 px-3 text-center">Qty</th>
                                <th className="py-2 px-3">Asset Details (S/N, Brand)</th>
                                <th className="py-2 px-3 text-right">Condition</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            <tr>
                                <td className="py-3 px-3 align-top">
                                    <p className="text-[11px] font-black text-slate-900">{order.product.name}</p>
                                    <p className="text-[9px] text-slate-500 font-bold uppercase mt-0.5">{order.product.variant}</p>
                                </td>
                                <td className="py-3 px-3 text-center align-top font-black text-sm">{order.units}</td>
                                <td className="py-3 px-3 align-top">
                                    <div className="space-y-1">
                                        {order.assigned_units.map((unit, i) => (
                                            <p key={i} className="text-[10px] font-mono font-bold text-slate-700">
                                                {unit.brand} • {unit.serial_number}
                                            </p>
                                        ))}
                                    </div>
                                </td>
                                <td className="py-3 px-3 text-right align-top font-black text-[9px] text-indigo-600 uppercase italic">
                                    {order.assigned_units[0]?.condition || 'Standard'}
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                {/* Financial Breakdown */}
                <div className="grid grid-cols-2 gap-10 mb-8 items-start">
                    <div>
                        <h4 className="text-[10px] font-black uppercase tracking-tighter text-slate-400 mb-2 underline decoration-slate-200 underline-offset-4">Installation Extras</h4>
                        <div className="space-y-2 mt-2">
                            {order.charges && order.charges.length > 0 ? (
                                order.charges.map((charge, i) => (
                                    <div key={i} className="flex justify-between text-[11px] border-b border-slate-50 pb-1">
                                        <span className="text-slate-600">
                                            {charge.title} 
                                            <span className="text-[9px] font-bold text-slate-400 ml-1">(Qty: {charge.meta?.quantity})</span>
                                        </span>
                                        <span className="font-bold text-slate-900">₹{parseFloat(charge.amount).toLocaleString()}</span>
                                    </div>
                                ))
                            ) : (
                                <p className="text-[10px] italic text-slate-400">No extra charges included.</p>
                            )}
                        </div>

                        {/* Print Only Payment Schedule */}
                        <div className="mt-6">
                            <h4 className="text-[10px] font-black uppercase tracking-tighter text-slate-400 mb-2 underline decoration-slate-200 underline-offset-4">Payment Schedule</h4>
                            <table className="w-full text-[9px] mt-2">
                                <thead>
                                    <tr className="text-slate-400 text-left uppercase font-black tracking-widest border-b border-slate-100">
                                        <th className="py-1">Type</th>
                                        <th className="py-1">Due Date</th>
                                        <th className="py-1 text-right">Amount</th>
                                        <th className="py-1 text-right">Status</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {order.payments.map((p, i) => (
                                        <tr key={i} className="border-b border-slate-50">
                                            <td className="py-1 font-bold">{p.type === 'booking' ? 'Booking' : `Month ${p.month_number}`}</td>
                                            <td className="py-1">{p.status === 'paid' ? p.paid_at : p.due_date}</td>
                                            <td className="py-1 text-right font-bold">₹{parseFloat(p.amount).toLocaleString()}</td>
                                            <td className="py-1 text-right uppercase font-black text-[7px]">{p.status}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                    <div>
                        <div className="bg-slate-50 p-4 rounded-xl border-2 border-slate-900">
                            <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-4">Billing Breakdown</h4>
                            <div className="space-y-2">
                                <div className="flex justify-between text-[11px] font-medium">
                                    <span className="text-slate-500">Monthly Rent ({order.units} units)</span>
                                    <span className="font-bold text-slate-900">₹{(order.monthly_price * order.units).toLocaleString()}</span>
                                </div>
                                <div className="flex justify-between text-[11px] font-medium">
                                    <span className="text-slate-500">Security Deposit</span>
                                    <span className="font-bold text-slate-900">₹{(order.security_deposit * order.units).toLocaleString()}</span>
                                </div>
                                <div className="flex justify-between text-[11px] font-medium">
                                    <span className="text-slate-500">Delivery Fee</span>
                                    <span className="text-emerald-600 font-black uppercase text-[9px]">Free</span>
                                </div>
                                <div className="pt-3 border-t border-slate-200 flex justify-between items-end">
                                    <span className="text-[10px] font-black uppercase text-slate-400">Total Paid (INR)</span>
                                    <span className="text-2xl font-black tracking-tighter text-slate-900 leading-none">₹{order.total_amount.toLocaleString()}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Simple Policy List */}
                <div className="mb-10 px-6 py-5 bg-slate-50/50 rounded-2xl border border-slate-200 relative">
                    <div className="absolute top-0 right-6 translate-y-[-50%] bg-white px-3 border border-slate-200 rounded-full">
                         <span className="text-[9px] font-black uppercase tracking-widest text-slate-400">Terms & Policies Accepted</span>
                    </div>
                    <div className="grid grid-cols-2 gap-x-8 gap-y-3">
                        {[
                            'Minimum commitment period is 3 months from installation.',
                            'Equipment for personal/office use only; no sub-letting allowed.',
                            'Security deposit returned within 5 days post-inspection.',
                            'Maintenance and support included during rental period.',
                            'Full refund if cancelled 48 hours before installation.',
                            'Early termination results in security deposit forfeiture.',
                            'Deductions apply for user-inflicted physical damages.',
                            'Installation and cabling charges are non-refundable.'
                        ].map((point, i) => (
                            <div key={i} className="flex items-center gap-2">
                                <CheckCircle2 className="w-2.5 h-2.5 text-emerald-600 shrink-0" strokeWidth={3} />
                                <span className="text-[10px] font-medium text-slate-700 leading-none">{point}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Final Signatures */}
                <div className="grid grid-cols-2 gap-24 mt-16 text-center">
                    <div className="space-y-2">
                        <div className="border-t border-slate-400 pt-2">
                            <p className="text-[10px] font-black uppercase tracking-widest leading-none">Customer Signature</p>
                            <p className="text-[9px] font-bold text-slate-400 mt-1 uppercase tracking-tighter">({order.address.full_name})</p>
                        </div>
                    </div>
                    <div className="space-y-2">
                        <div className="border-t border-slate-400 pt-2 relative">
                            {/* Optional: Add a simple authorized stamp placeholder */}
                            <div className="absolute -top-10 left-1/2 -translate-x-1/2 opacity-20 pointer-events-none print:opacity-10">
                                <p className="text-xl font-black text-rose-600 border-2 border-rose-600 px-3 py-1 rotate-[-12deg] tracking-widest uppercase">Rentnest</p>
                            </div>
                            <p className="text-[10px] font-black uppercase tracking-widest leading-none">Authorized Signatory</p>
                            <p className="text-[9px] font-bold text-slate-400 mt-1 uppercase tracking-tighter">(System Generated Receipt)</p>
                        </div>
                    </div>
                </div>

                <div className="mt-16 text-center">
                    <p className="text-[8px] font-black text-slate-400 uppercase tracking-[0.5em]">Digitally Verified • Issued by Rentnest Lifestyle Technologies</p>
                </div>
            </div>

            <style dangerouslySetInnerHTML={{
                __html: `
                @media print {
                    nav, footer, header, aside, .main-footer, .print\\:hidden, #web-only-view, [data-sidebar], [data-sidebar-inset] { 
                        display: none !important; 
                        visibility: hidden !important; 
                        height: 0 !important;
                        overflow: hidden !important;
                    }
                    html, body {
                        background: white !important;
                        font-family: 'Inter', system-ui, sans-serif !important; /* Retain original font-family */
                        margin: 0 !important;
                        padding: 0 !important;
                        height: auto !important;
                        min-height: 0 !important;
                        overflow: visible !important;
                    }
                    #print-receipt {
                        display: block !important;
                        visibility: visible !important;
                        position: absolute !important;
                        top: 0 !important;
                        left: 0 !important;
                        width: 100% !important;
                        margin: 0 !important;
                        padding: 0 !important;
                        z-index: 9999 !important;
                        background: white !important;
                    }
                    @page { margin: 0.5cm; size: portrait; }
                    
                    /* Force background for tables and badges */
                    .bg-slate-50 { background: #f8fafc !important; -webkit-print-color-adjust: exact; }
                    .bg-slate-900 { background: #0f172a !important; -webkit-print-color-adjust: exact; color: white !important; }
                    .text-emerald-600 { color: #059669 !important; }
                    .text-indigo-600 { color: #4f46e5 !important; }
                    
                    /* Keep elements together */
                    div, table, tr { page-break-inside: avoid; }
                    
                    /* No extra margin for first child */
                    .print-receipt > div:first-child { margin-top: 0 !important; }
                }
            ` }} />
        </MainLayout>
    );
}