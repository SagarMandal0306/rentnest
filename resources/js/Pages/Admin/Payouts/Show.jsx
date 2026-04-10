import AdminLayout from "@/Layouts/AdminLayout";
import { Head, Link } from "@inertiajs/react";
import {
    ArrowLeft,
    Calendar,
    CheckCircle2,
    Clock,
    Hash,
    ReceiptText,
    User,
    XCircle,
    Info,
    Check
} from "lucide-react";
import { Badge } from "@/Components/ui/badge";
import { Button } from "@/Components/ui/button";
import { Separator } from "@/Components/ui/separator";
import React from "react";
import { useToast } from "@/hooks/use-toast";
import { router } from "@inertiajs/react";

export default function Show({ payout }) {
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
                label: 'Paid',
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
        };
        return configs[status?.toLowerCase()] || {
            label: status || 'Unknown',
            badge: "bg-slate-50 text-slate-700 border-slate-100",
            icon: Info,
            color: "text-slate-600"
        };
    };

    const statusConfig = getStatusConfig(payout.status);
    const StatusIcon = statusConfig.icon;

    const handleMarkAsPaid = () => {
        if (confirm('Are you sure you want to mark this payout as paid?')) {
            router.patch(route('admin.payouts.update_status', payout.id), {
                status: 'success'
            }, {
                onSuccess: () => {
                    toast({
                        title: "Success",
                        description: "Payout marked as paid successfully.",
                    });
                }
            });
        }
    };

    return (
        <AdminLayout title={`Payout Details`}>
            <Head title={`Admin | Payout Details - #${payout.id}`} />

            <div className="max-w-7xl mx-auto py-6">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                    <div className="flex items-center gap-4">
                        <Link
                            href={route('admin.payouts.index')}
                            className="p-2.5 rounded-xl bg-white border border-slate-200 text-slate-500 hover:text-indigo-600 hover:border-indigo-100 transition-all shadow-sm"
                        >
                            <ArrowLeft className="w-5 h-5" />
                        </Link>
                        <div>
                            <div className="flex items-center gap-3 mb-1">
                                <h1 className="text-2xl font-black text-slate-900">Payout Details</h1>
                                <Badge className={`capitalize rounded-lg px-2.5 py-0.5 border shadow-none ${statusConfig.badge}`}>
                                    {statusConfig.label}
                                </Badge>
                            </div>
                            <p className="text-slate-500 text-sm font-medium font-mono">
                                Payout #P-{payout.id}
                            </p>
                        </div>
                    </div>

                    {payout.status === 'pending' && (
                        <Button 
                            onClick={handleMarkAsPaid}
                            className="rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-6"
                        >
                            <Check className="w-4 h-4 mr-2" />
                            Mark as Paid
                        </Button>
                    )}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2 space-y-6">
                        <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-slate-100">
                            <div className="flex items-center justify-between mb-8">
                                <h3 className="text-xs font-black uppercase tracking-widest text-slate-400 flex items-center gap-2">
                                    <ReceiptText className="w-4 h-4" />
                                    Payout Summary
                                </h3>
                                <div className="text-right">
                                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">Created On</p>
                                    <p className="text-sm font-bold text-slate-900">
                                        {new Date(payout.created_at).toLocaleString('en-IN', {
                                            dateStyle: 'medium',
                                            timeStyle: 'short'
                                        })}
                                    </p>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="space-y-6">
                                    <div>
                                        <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">Amount to Refund</p>
                                        <p className="text-4xl font-black text-slate-900 tracking-tighter">
                                            {formatCurrency(payout.amount)}
                                        </p>
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">Payout Method</p>
                                            <p className="font-bold text-slate-700 capitalize">{payout.gateway || 'Manual'}</p>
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
                                                Flow: Payout
                                            </p>
                                        </div>
                                    </div>
                                    <Separator className="bg-slate-200/50" />
                                    <div className="pt-2">
                                        <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">Description</p>
                                        <p className="text-sm text-slate-600 italic">
                                            {payout.meta?.type === 'security_deposit_refund' ? 'Security Deposit Refund' : 'General Payout'}
                                        </p>
                                    </div>
                                    {payout.paid_at && (
                                        <div className="pt-2">
                                            <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">Paid At</p>
                                            <p className="text-xs font-bold text-emerald-600">
                                                {new Date(payout.paid_at).toLocaleString('en-IN', {
                                                    dateStyle: 'medium',
                                                    timeStyle: 'short'
                                                })}
                                            </p>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-slate-100">
                                <h3 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-6 flex items-center gap-2">
                                    <Hash className="w-4 h-4" />
                                    Linked Order
                                </h3>
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-lg font-black text-slate-900">#{payout.order_no}</p>
                                        <p className="text-xs text-slate-500 mt-1 uppercase font-bold tracking-tighter">
                                            {payout.rental_order?.status}
                                        </p>
                                    </div>
                                    <Link 
                                        href={route('admin.orders.show', payout.rental_order_id)}
                                        className="p-3 rounded-xl bg-indigo-50 text-indigo-600 hover:bg-indigo-100 transition-colors"
                                    >
                                        <Info className="w-5 h-5" />
                                    </Link>
                                </div>
                            </div>

                            <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-slate-100">
                                <h3 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-6 flex items-center gap-2">
                                    <Calendar className="w-4 h-4" />
                                    Customer
                                </h3>
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 font-bold">
                                        {payout.user?.name?.charAt(0)}
                                    </div>
                                    <div>
                                        <p className="font-bold text-slate-900 leading-tight">{payout.user?.name}</p>
                                        <p className="text-[10px] text-slate-500 truncate max-w-[150px]">{payout.user?.email}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="space-y-6">
                        <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-slate-100">
                            <h3 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-8 flex items-center gap-2">
                                <User className="w-4 h-4" />
                                Customer Payout Info
                            </h3>
                            <div className="space-y-4">
                                {payout.user?.payout_details?.length > 0 ? (
                                    <div className="space-y-4">
                                        {payout.user.payout_details.map((detail, index) => (
                                            <div key={index} className="p-4 rounded-xl border border-slate-100 bg-slate-50/50">
                                                <div className="flex items-center justify-between mb-2">
                                                    <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 italic">{detail.type} Payout</span>
                                                    {detail.is_default && <Badge className="bg-emerald-50 text-emerald-600 border-emerald-100 shadow-none text-[10px] py-0 px-2 h-4">Default</Badge>}
                                                </div>
                                                {detail.type === 'bank' ? (
                                                    <div className="space-y-1">
                                                        <p className="text-sm font-bold text-slate-900">{detail.account_holder_name}</p>
                                                        <p className="text-sm text-slate-600 font-mono tracking-tighter">{detail.account_number}</p>
                                                        <p className="text-[10px] text-slate-500 uppercase font-bold">{detail.bank_name} <span className="text-slate-300 mx-1">|</span> {detail.ifsc_code}</p>
                                                    </div>
                                                ) : (
                                                    <div className="space-y-1">
                                                        <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest">UPI ID</p>
                                                        <p className="text-sm text-slate-600 font-mono tracking-tighter">{detail.upi_id}</p>
                                                    </div>
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <p className="text-sm text-slate-500 italic">No bank details provided.</p>
                                )}
                                
                                <Button 
                                    variant="outline" 
                                    className="w-full rounded-xl border-slate-200 text-xs font-bold text-slate-600 hover:bg-slate-50"
                                    asChild
                                >
                                    <Link href={route('admin.users.show', payout.user_id)}>
                                        Go to User Profile
                                    </Link>
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
}
