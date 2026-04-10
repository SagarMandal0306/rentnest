import React from "react";
import AdminLayout from "@/Layouts/AdminLayout";
import { Head, Link } from "@inertiajs/react";
import { 
    User, Mail, Phone, Calendar, ShieldCheck, 
    CreditCard, Package, Clock, ArrowLeft, 
    CheckCircle2, XCircle, AlertCircle, Building2,
    Smartphone, History, ExternalLink
} from "lucide-react";
import { Badge } from "@/Components/ui/badge";
import { Button } from "@/Components/ui/button";
import { Separator } from "@/Components/ui/separator";

export default function Show({ user, orders }) {
    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    };

    const getStatusBadge = (status) => {
        const configs = {
            active: "bg-emerald-50 text-emerald-700 border-emerald-100",
            pending: "bg-amber-50 text-amber-700 border-amber-100",
            cancelled: "bg-rose-50 text-rose-700 border-rose-100",
            completed: "bg-slate-50 text-slate-700 border-slate-100",
        };
        return configs[status.toLowerCase()] || "bg-slate-50 text-slate-700 border-slate-100";
    };

    return (
        <AdminLayout title="User Details">
            <Head title={`Admin | User: ${user.name}`} />

            <div className="mb-6">
                <Link
                    href={route('admin.users.index')}
                    className="flex items-center gap-2 text-slate-500 hover:text-slate-900 transition-colors text-sm font-medium"
                >
                    <ArrowLeft className="w-4 h-4" />
                    Back to Users
                </Link>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left Column: User Profile & KYC */}
                <div className="lg:col-span-1 space-y-8">
                    {/* User Card */}
                    <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-slate-100">
                        <div className="flex flex-col items-center text-center">
                            <div className="w-24 h-24 rounded-3xl bg-slate-900 flex items-center justify-center text-white text-3xl font-bold mb-4 shadow-xl">
                                {user.name.charAt(0)}
                            </div>
                            <h2 className="text-xl font-bold text-slate-900">{user.name}</h2>
                            <p className="text-slate-500 text-sm mb-4 uppercase tracking-widest font-bold font-mono px-3 py-1 bg-slate-100 rounded-full inline-block mt-2">
                                {user.role}
                            </p>
                            
                            <div className="flex items-center gap-2 mt-2">
                                <Badge variant="outline" className={user.is_active ? "bg-emerald-50 text-emerald-700 border-emerald-100" : "bg-rose-50 text-rose-700 border-rose-100"}>
                                    {user.is_active ? "Active Account" : "Inactive"}
                                </Badge>
                                <Badge variant="outline" className={user.kyc?.status === 'approved' ? "bg-blue-50 text-blue-700 border-blue-100" : "bg-slate-50 text-slate-700 border-slate-100"}>
                                    {user.kyc?.status === 'approved' ? "Verified" : "Unverified"}
                                </Badge>
                            </div>
                        </div>

                        <Separator className="my-8 bg-slate-50" />

                        <div className="space-y-6">
                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400">
                                    <Mail className="w-5 h-5" />
                                </div>
                                <div>
                                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 leading-none mb-1">Email Address</p>
                                    <p className="text-sm font-bold text-slate-800">{user.email}</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400">
                                    <Phone className="w-5 h-5" />
                                </div>
                                <div>
                                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 leading-none mb-1">Phone Number</p>
                                    <p className="text-sm font-bold text-slate-800">{user.phone || 'N/A'}</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400">
                                    <Calendar className="w-5 h-5" />
                                </div>
                                <div>
                                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 leading-none mb-1">Joined On</p>
                                    <p className="text-sm font-bold text-slate-800">{formatDate(user.created_at)}</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* KYC Section */}
                    <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-slate-100">
                        <h3 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-6 flex items-center gap-2">
                            <ShieldCheck className="w-4 h-4" />
                            KYC Information
                        </h3>
                        {user.kyc ? (
                            <div className="space-y-4">
                                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
                                    <div className="flex justify-between items-center mb-2">
                                        <span className="text-[10px] font-black uppercase text-slate-400">Status</span>
                                        <Badge variant="outline" className={user.kyc.status === 'approved' ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700"}>
                                            {user.kyc.status.toUpperCase()}
                                        </Badge>
                                    </div>
                                    <p className="text-xs font-bold text-slate-800">Verified on {formatDate(user.kyc.updated_at)}</p>
                                </div>
                                <Link 
                                    href={route('admin.kyc.show', user.kyc.id)}
                                    className="text-xs font-bold text-indigo-600 hover:text-indigo-700 flex items-center gap-1 mt-2"
                                >
                                    View KYC Documents <ExternalLink className="w-3 h-3" />
                                </Link>
                            </div>
                        ) : (
                            <div className="py-6 text-center">
                                <XCircle className="w-8 h-8 text-slate-200 mx-auto mb-2" />
                                <p className="text-xs font-bold text-slate-400 tracking-tight">KYC Not Submitted</p>
                            </div>
                        )}
                    </div>
                </div>

                {/* Middle & Right Column: Subscriptions & Payouts */}
                <div className="lg:col-span-2 space-y-8">
                    {/* Active Subscriptions (Orders) */}
                    <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-slate-100">
                        <h3 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-6 flex items-center gap-2">
                            <Package className="w-4 h-4" />
                            Active Subscriptions & Orders
                        </h3>

                        {orders.length > 0 ? (
                            <div className="space-y-4">
                                {orders.map((order) => (
                                    <div key={order.id} className="flex items-center justify-between p-5 rounded-2xl border border-slate-100 bg-slate-50/30 hover:bg-slate-50 transition-colors">
                                        <div className="flex items-center gap-4">
                                            <div className="w-12 h-12 rounded-xl bg-white border border-slate-100 flex items-center justify-center overflow-hidden">
                                                {order.package?.variant?.rental_product?.image ? (
                                                     <img src={order.package.variant.rental_product.image} className="w-full h-full object-cover" />
                                                ) : (
                                                    <Package className="w-6 h-6 text-slate-200" />
                                                )}
                                            </div>
                                            <div>
                                                <p className="text-sm font-bold text-slate-800">{order.order_no}</p>
                                                <p className="text-[10px] font-medium text-slate-500">{order.package?.variant?.rental_product?.name} ({order.units} Units)</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-4">
                                            <Badge variant="outline" className={getStatusBadge(order.status)}>
                                                {order.status}
                                            </Badge>
                                            <Link href={route('admin.orders.show', order.id)}>
                                                <Button size="icon" variant="ghost" className="rounded-xl">
                                                    <ExternalLink className="w-4 h-4" />
                                                </Button>
                                            </Link>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="py-12 text-center bg-slate-50/50 rounded-3xl border border-dashed border-slate-200">
                                <Clock className="w-10 h-10 text-slate-200 mx-auto mb-3" />
                                <p className="text-sm font-bold text-slate-400">No active subscriptions found.</p>
                            </div>
                        )}
                    </div>

                    {/* Payout Methods (Masked) */}
                    <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-slate-100">
                        <h3 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-6 flex items-center gap-2">
                            <CreditCard className="w-4 h-4" />
                            Payout Methods (Masked)
                        </h3>

                        {user.payout_details && user.payout_details.length > 0 ? (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {user.payout_details.map((payout) => (
                                    <div key={payout.id} className="p-5 rounded-3xl border border-slate-100 bg-white shadow-sm relative overflow-hidden group">
                                        {payout.is_default && (
                                            <div className="absolute top-0 right-0 px-3 py-1 bg-primary text-white text-[8px] font-black uppercase tracking-widest rounded-bl-xl">
                                                Primary
                                            </div>
                                        )}
                                        <div className="flex items-center gap-3 mb-4">
                                            <div className="w-10 h-10 rounded-2xl bg-slate-50 flex items-center justify-center text-slate-400">
                                                {payout.type === 'bank' ? <Building2 className="w-5 h-5" /> : <Smartphone className="w-5 h-5" />}
                                            </div>
                                            <div>
                                                <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 leading-none mb-1">
                                                    {payout.type === 'bank' ? 'Bank Account' : 'UPI ID'}
                                                </p>
                                                <p className="text-sm font-bold text-slate-800">
                                                    {payout.type === 'bank' ? payout.bank_name : 'UPI (VPA)'}
                                                </p>
                                            </div>
                                        </div>
                                        <div className="space-y-1">
                                            {payout.type === 'bank' ? (
                                                <>
                                                    <p className="text-xs font-medium text-slate-500">{payout.account_holder_name}</p>
                                                    <p className="text-sm font-mono font-black text-slate-900 tracking-wider mt-1">{payout.account_number}</p>
                                                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">IFSC: {payout.ifsc_code}</p>
                                                </>
                                            ) : (
                                                <p className="text-sm font-mono font-black text-slate-900 tracking-wider">{payout.upi_id}</p>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="py-12 text-center bg-slate-50/50 rounded-3xl border border-dashed border-slate-200">
                                <AlertCircle className="w-10 h-10 text-slate-200 mx-auto mb-3" />
                                <p className="text-sm font-bold text-slate-400">No payout methods configured.</p>
                            </div>
                        )}
                    </div>

                    {/* Recent Transactions */}
                    <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-slate-100">
                        <h3 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-6 flex items-center gap-2">
                            <History className="w-4 h-4" />
                            Recent Transactions
                        </h3>

                        {user.transactions && user.transactions.length > 0 ? (
                            <div className="overflow-x-auto">
                                <table className="w-full text-left text-sm">
                                    <thead>
                                        <tr className="border-b border-slate-50">
                                            <th className="pb-4 font-black uppercase tracking-widest text-[10px] text-slate-400">Date</th>
                                            <th className="pb-4 font-black uppercase tracking-widest text-[10px] text-slate-400">Transaction ID</th>
                                            <th className="pb-4 font-black uppercase tracking-widest text-[10px] text-slate-400">Amount</th>
                                            <th className="pb-4 font-black uppercase tracking-widest text-[10px] text-slate-400 text-right">Status</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-50">
                                        {user.transactions.map((txn) => (
                                            <tr key={txn.id}>
                                                <td className="py-4 text-xs font-bold text-slate-600">{formatDate(txn.created_at)}</td>
                                                <td className="py-4 text-xs font-mono font-bold text-slate-900">{txn.cf_order_id || txn.order_no}</td>
                                                <td className="py-4 text-sm font-black text-slate-800">₹{parseFloat(txn.amount).toLocaleString()}</td>
                                                <td className="py-4 text-right">
                                                    <Badge variant="outline" className={txn.status === 'success' ? "bg-emerald-50 text-emerald-700 font-black uppercase text-[9px]" : "bg-amber-50 text-amber-700 font-black uppercase text-[9px]"}>
                                                        {txn.status}
                                                    </Badge>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        ) : (
                            <div className="py-12 text-center">
                                <History className="w-10 h-10 text-slate-100 mx-auto mb-3" />
                                <p className="text-xs font-bold text-slate-400 tracking-tight">No recent transactions found.</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
}
