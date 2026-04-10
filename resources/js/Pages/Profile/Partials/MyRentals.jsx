import React from 'react';
import { Link } from '@inertiajs/react';
import {
    Box,
    ChevronRight,
    Clock,
    CreditCard,
    Calendar,
    Receipt,
    AlertCircle,
    ChevronLeft
} from 'lucide-react';

export default function MyRentals({ orders }) {
    const { items, pagination } = orders;

    // Helper to format currency
    const formatCurrency = (amount) => {
        return new Intl.NumberFormat('en-IN', {
            style: 'currency',
            currency: 'INR',
            maximumFractionDigits: 0,
        }).format(amount);
    };

    // Helper for status colors
    const getStatusStyles = (status) => {
        const styles = {
            draft: "bg-slate-100 text-slate-600 border-slate-200",
            payment_completed: "bg-blue-50 text-blue-700 border-blue-100",
            approved: "bg-emerald-50 text-emerald-700 border-emerald-100",
            installed: "bg-cyan-50 text-cyan-700 border-cyan-100",
            active: "bg-green-50 text-green-700 border-green-100",
            completed: "bg-slate-50 text-slate-500 border-slate-100",
            cancelled: "bg-rose-50 text-rose-700 border-rose-100",
            rejected: "bg-orange-50 text-orange-700 border-orange-100",
        };
        return styles[status.toLowerCase()] || styles.draft;
    };

    return (
        <div className="max-w-5xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                <div>
                    <h3 className="text-2xl font-black text-slate-900 tracking-tight">My Rentals</h3>
                    <p className="text-sm text-slate-500 font-medium">
                        Manage your subscriptions and track delivery status.
                    </p>
                </div>
                <div className="bg-white px-4 py-2 rounded-2xl border border-slate-100 shadow-sm">
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Total Orders: </span>
                    <span className="text-sm font-black text-indigo-600">{pagination.total}</span>
                </div>
            </div>

            {items.length === 0 ? (
                <div className="bg-white border-2 border-dashed border-slate-200 rounded-[2rem] p-16 flex flex-col items-center text-center">
                    <div className="bg-slate-50 p-6 rounded-full mb-4">
                        <Box className="w-12 h-12 text-slate-300" />
                    </div>
                    <h4 className="text-lg font-bold text-slate-900">No rentals found</h4>
                    <p className="text-slate-500 max-w-xs mx-auto mt-2">You haven't placed any rental orders yet. Start browsing our collection!</p>
                    <Link href={route('home')} className="mt-6 bg-slate-900 text-white px-6 py-3 rounded-xl font-bold text-sm hover:bg-indigo-600 transition-colors">
                        Browse Products
                    </Link>
                </div>
            ) : (
                <div className="space-y-4">
                    {/* Orders List */}
                    {items.map((order) => (
                        <div
                            key={order.order_no}
                            className="bg-white border border-slate-100 rounded-3xl p-6 shadow-sm hover:shadow-md transition-all group"
                        >
                            <div className="flex flex-col lg:flex-row lg:items-center gap-6">
                                {/* Order Identity */}
                                <div className="flex-1">
                                    <div className="flex items-center gap-3 mb-3">
                                        <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border ${getStatusStyles(order.status)}`}>
                                            {order.status}
                                        </span>
                                        <span className="text-xs font-bold text-slate-400">
                                            #{order.order_no}
                                        </span>
                                    </div>
                                    <h4 className="text-lg font-black text-slate-900 group-hover:text-indigo-600 transition-colors">
                                        {order?.package?.duration_months} Months
                                    </h4>
                                    <div className="flex flex-wrap items-center gap-y-2 gap-x-4 mt-3">
                                        <div className="flex items-center gap-1.5 text-slate-500 text-xs font-bold">
                                            <Calendar className="w-3.5 h-3.5" />
                                            {new Date(order.created_at).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                                        </div>
                                        <div className="flex items-center gap-1.5 text-slate-500 text-xs font-bold uppercase">
                                            <CreditCard className="w-3.5 h-3.5" />
                                            {order.payment_mode}
                                        </div>
                                        <div className="flex items-center gap-1.5 text-slate-500 text-xs font-bold">
                                            <Box className="w-3.5 h-3.5" />
                                            {order.units} {order.units > 1 ? 'Units' : 'Unit'}
                                        </div>
                                    </div>
                                </div>

                                {/* Pricing Breakdown */}
                                <div className="lg:border-l lg:border-slate-50 lg:pl-8 flex flex-row lg:flex-col justify-between items-center lg:items-start gap-2">
                                    <div>
                                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Total Paid</p>
                                        <p className="text-xl font-black text-slate-900">{formatCurrency(order.total_amount)}</p>
                                    </div>
                                    <div className="hidden lg:block">
                                        <p className="text-[10px] font-bold text-emerald-600">Incl. ₹{order.security_deposit} Deposit</p>
                                    </div>
                                </div>

                                {/* Action Button */}
                                <div className="lg:pl-4">
                                    <Link
                                        href={route('order.receipt', order.order_no)}
                                        className="flex items-center justify-center gap-2 w-full lg:w-auto bg-slate-50 text-slate-700 hover:bg-indigo-600 hover:text-white px-5 py-3 rounded-2xl font-bold text-sm transition-all"
                                    >
                                        <Receipt className="w-4 h-4" />
                                        View Details
                                        <ChevronRight className="w-4 h-4" />
                                    </Link>
                                </div>
                            </div>
                        </div>
                    ))}

                    {/* Pagination Footer */}
                    {pagination.total_pages > 1 && (
                        <div className="mt-10 flex items-center justify-between border-t border-slate-100 pt-8">
                            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                                Showing {pagination.from} - {pagination.to} of {pagination.total}
                            </p>

                            <div className="flex items-center gap-2">
                                {/* Previous Page */}
                                {pagination.current_page > 1 ? (
                                    <Link
                                        href={`?page=${pagination.current_page - 1}`}
                                        className="p-2 rounded-xl bg-white border border-slate-200 hover:border-indigo-600 hover:text-indigo-600 transition-all shadow-sm"
                                    >
                                        <ChevronLeft className="w-5 h-5" />
                                    </Link>
                                ) : (
                                    <div className="p-2 rounded-xl bg-slate-50 border border-slate-100 text-slate-300 cursor-not-allowed">
                                        <ChevronLeft className="w-5 h-5" />
                                    </div>
                                )}

                                {/* Page Numbers (Simple version) */}
                                <div className="bg-white border border-slate-200 rounded-xl px-4 py-2 text-sm font-black text-slate-700 shadow-sm">
                                    {pagination.current_page} <span className="text-slate-300 px-1">/</span> {pagination.last_page}
                                </div>

                                {/* Next Page */}
                                {pagination.has_more_pages ? (
                                    <Link
                                        href={`?page=${pagination.current_page + 1}`}
                                        className="p-2 rounded-xl bg-white border border-slate-200 hover:border-indigo-600 hover:text-indigo-600 transition-all shadow-sm"
                                    >
                                        <ChevronRight className="w-5 h-5" />
                                    </Link>
                                ) : (
                                    <div className="p-2 rounded-xl bg-slate-50 border border-slate-100 text-slate-300 cursor-not-allowed">
                                        <ChevronRight className="w-5 h-5" />
                                    </div>
                                )}
                            </div>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}