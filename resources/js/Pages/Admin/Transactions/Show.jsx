import AdminLayout from "@/Layouts/AdminLayout";
import { Head, Link } from "@inertiajs/react";
import {
    ArrowLeft,
    Calendar,
    CheckCircle2,
    Clock,
    CreditCard,
    ExternalLink,
    Hash,
    Info,
    ReceiptText,
    User,
    XCircle,
    AlertCircle,
    Copy,
    Printer
} from "lucide-react";
import { Badge } from "@/Components/ui/badge";
import { Button } from "@/Components/ui/button";
import { Separator } from "@/Components/ui/separator";
import React from "react";
import { useToast } from "@/hooks/use-toast";

export default function Show({ transaction }) {
    const { toast } = useToast();
    const formatCurrency = (amount) => {
        return new Intl.NumberFormat("en-IN", {
            style: "currency",
            currency: "INR",
            maximumFractionDigits: 0,
        }).format(amount);
    };

    const getStatusConfig = (status) => {
        const configs = {
            success: {
                label: 'Success',
                badge: "bg-emerald-50 text-emerald-700 border-emerald-100",
                icon: CheckCircle2,
                color: "text-emerald-600"
            },
            pending: {
                label: 'Pending',
                badge: "bg-amber-50 text-amber-700 border-amber-100",
                icon: Clock,
                color: "text-amber-600"
            },
            failed: {
                label: 'Failed',
                badge: "bg-rose-50 text-rose-700 border-rose-100",
                icon: XCircle,
                color: "text-rose-600"
            },
            flagged: {
                label: 'Flagged',
                badge: "bg-orange-50 text-orange-700 border-orange-100",
                icon: AlertCircle,
                color: "text-orange-600"
            },
        };
        return configs[status?.toLowerCase()] || {
            label: status || 'Unknown',
            badge: "bg-slate-50 text-slate-700 border-slate-100",
            icon: Info,
            color: "text-slate-600"
        };
    };

    const statusConfig = getStatusConfig(transaction.status);
    const StatusIcon = statusConfig.icon;

    const copyToClipboard = (text, label) => {
        navigator.clipboard.writeText(text);
        toast({
            title: "Copied to clipboard",
            description: `${label} has been copied.`,
        });
    };

    return (
        <AdminLayout title={`Transaction Details`}>
            <Head title={`Admin | Transaction Details - ${transaction.cf_order_id}`} />

            <div className="max-w-7xl mx-auto py-6">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                    <div className="flex items-center gap-4">
                        <Link
                            href={route('admin.transactions.index')}
                            className="p-2.5 rounded-xl bg-white border border-slate-200 text-slate-500 hover:text-indigo-600 hover:border-indigo-100 transition-all shadow-sm"
                        >
                            <ArrowLeft className="w-5 h-5" />
                        </Link>
                        <div>
                            <div className="flex items-center gap-3 mb-1">
                                <h1 className="text-2xl font-black text-slate-900">Transaction Details</h1>
                                <Badge className={`capitalize rounded-lg px-2.5 py-0.5 border shadow-none ${statusConfig.badge}`}>
                                    {statusConfig.label}
                                </Badge>
                            </div>
                            <p className="text-slate-500 text-sm font-medium font-mono">
                                Gateway ID: {transaction.cf_order_id}
                            </p>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Main Content */}
                    <div className="lg:col-span-2 space-y-6">
                        {/* Summary Card */}
                        <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-slate-100">
                            <div className="flex items-center justify-between mb-8">
                                <h3 className="text-xs font-black uppercase tracking-widest text-slate-400 flex items-center gap-2">
                                    <ReceiptText className="w-4 h-4" />
                                    Payment Summary
                                </h3>
                                <div className="text-right">
                                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">Received On</p>
                                    <p className="text-sm font-bold text-slate-900">
                                        {transaction.paid_at ? new Date(transaction.paid_at).toLocaleString('en-IN', {
                                            dateStyle: 'medium',
                                            timeStyle: 'short'
                                        }) : 'N/A'}
                                    </p>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="space-y-6">
                                    <div>
                                        <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">Amount</p>
                                        <p className="text-4xl font-black text-slate-900 tracking-tighter">
                                            {formatCurrency(transaction.amount)}
                                        </p>
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">Gateway</p>
                                            <p className="font-bold text-slate-700 capitalize">{transaction.gateway || 'Cashfree'}</p>
                                        </div>
                                    </div>
                                </div>

                                <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100 space-y-4">
                                    <div className="flex items-start gap-3">
                                        <div className={`mt-1 p-1.5 rounded-lg bg-white border border-slate-100 ${statusConfig.color}`}>
                                            <StatusIcon className="w-4 h-4" />
                                        </div>
                                        <div>
                                            <p className="font-bold text-slate-900 text-sm">Status: {statusConfig.label}</p>
                                            <p className="text-xs text-slate-500 mt-1 capitalize">
                                                Flow: {transaction.flow || 'Redirect'}
                                            </p>
                                        </div>
                                    </div>
                                    <Separator className="bg-slate-200/50" />
                                    <div className="space-y-4 pt-2">
                                        <div className="space-y-1.5">
                                            <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Transaction ID (Cashfree)</span>
                                            <div className="flex items-center justify-between">
                                                <code className="text-xs font-bold text-slate-700 bg-slate-100/50 px-2 py-1 rounded-md">
                                                    {transaction.cf_payment_id || 'NOT_FOUND'}
                                                </code>
                                                {transaction.cf_payment_id && (
                                                    <button 
                                                        onClick={() => copyToClipboard(transaction.cf_payment_id, "Payment ID")}
                                                        className="p-1.5 rounded-lg hover:bg-slate-200 text-slate-400 hover:text-indigo-600 transition-colors"
                                                    >
                                                        <Copy className="w-3.5 h-3.5" />
                                                    </button>
                                                )}
                                            </div>
                                        </div>
                                        
                                        <div className="space-y-1.5">
                                            <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Gateway Session ID</span>
                                            <div className="flex items-center gap-2">
                                                <code className="text-[10px] font-medium text-slate-500 bg-slate-100/30 px-2 py-1 rounded-md break-all flex-1">
                                                    {transaction.payment_session_id}
                                                </code>
                                                <button 
                                                    onClick={() => copyToClipboard(transaction.payment_session_id, "Session ID")}
                                                    className="p-1.5 rounded-lg hover:bg-slate-200 text-slate-400 hover:text-indigo-600 transition-colors shrink-0"
                                                >
                                                    <Copy className="w-3.5 h-3.5" />
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Order & Installment Info */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-slate-100">
                                <h3 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-6 flex items-center gap-2">
                                    <Hash className="w-4 h-4" />
                                    Linked Order
                                </h3>
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-lg font-black text-slate-900">#{transaction.order_no}</p>
                                        <p className="text-xs text-slate-500 mt-1">
                                            Status: <span className="font-bold uppercase tracking-tighter">{transaction.rental_order?.status}</span>
                                        </p>
                                    </div>
                                    <Link 
                                        href={route('admin.orders.show', transaction.rental_order_id)}
                                        className="p-3 rounded-xl bg-indigo-50 text-indigo-600 hover:bg-indigo-100 transition-colors"
                                    >
                                        <ExternalLink className="w-5 h-5" />
                                    </Link>
                                </div>
                            </div>

                            <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-slate-100">
                                <h3 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-6 flex items-center gap-2">
                                    <Calendar className="w-4 h-4" />
                                    Installment
                                </h3>
                                <div>
                                    <p className="text-lg font-black text-slate-900 uppercase">
                                        {transaction.rental_payment?.type === 'booking' ? 'Initial Booking' : `Month ${transaction.rental_payment?.month_number} Rent`}
                                    </p>
                                    <p className="text-xs text-slate-500 mt-1">
                                        Installment ID: <span className="font-mono font-bold tracking-tighter">#{transaction.rental_payment_id}</span>
                                    </p>
                                </div>
                            </div>
                        </div>

                    </div>

                    {/* Sidebar Area */}
                    <div className="space-y-6">
                        {/* Customer Card */}
                        <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-slate-100">
                            <h3 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-8 flex items-center gap-2">
                                <User className="w-4 h-4" />
                                Customer Details
                            </h3>
                            <div className="space-y-6">
                                <Link 
                                    href={route('admin.users.show', transaction.user_id)}
                                    className="flex items-center gap-4 group"
                                >
                                    <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 font-black text-lg border-2 border-transparent group-hover:border-indigo-100 group-hover:bg-indigo-50 group-hover:text-indigo-600 transition-all">
                                        {transaction.user?.name?.charAt(0)}
                                    </div>
                                    <div className="flex-1 overflow-hidden">
                                        <p className="font-black text-slate-900 leading-tight truncate group-hover:text-indigo-600 transition-colors">
                                            {transaction.user?.name}
                                        </p>
                                        <p className="text-xs text-slate-500 mt-1 truncate">{transaction.user?.email}</p>
                                    </div>
                                    <ExternalLink className="w-4 h-4 text-slate-300 group-hover:text-indigo-400 transition-colors" />
                                </Link>

                                <Separator className="bg-slate-50" />

                                <div className="space-y-4">
                                    <div>
                                        <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">Platform Member Since</p>
                                        <p className="text-sm font-bold text-slate-700">
                                            {transaction.user?.created_at ? new Date(transaction.user.created_at).toLocaleDateString('en-IN', {
                                                year: 'numeric',
                                                month: 'long'
                                            }) : 'N/A'}
                                        </p>
                                    </div>
                                    <Button 
                                        variant="outline" 
                                        className="w-full rounded-xl border-slate-200 text-xs font-bold text-slate-600 hover:bg-slate-50"
                                        asChild
                                    >
                                        <Link href={route('admin.users.show', transaction.user_id)}>
                                            View Full Profile
                                        </Link>
                                    </Button>
                                </div>
                            </div>
                        </div>

                        {/* Quick Actions */}
                        <div className="bg-indigo-600 rounded-[2rem] p-8 text-white shadow-xl shadow-indigo-100">
                            <h3 className="text-xs font-black uppercase tracking-[0.2em] text-indigo-200 mb-6 font-sans">Audit Actions</h3>
                            <div className="space-y-3">
                                <Button className="w-full bg-white/10 hover:bg-white/20 text-white border-transparent rounded-xl justify-start h-11">
                                    <Info className="w-4 h-4 mr-3" />
                                    Flag Transaction
                                </Button>
                                <Button className="w-full bg-white/10 hover:bg-white/20 text-white border-transparent rounded-xl justify-start h-11">
                                    <Printer className="w-4 h-4 mr-3" />
                                    Print Receipt
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
}
