import React from 'react';
import { Head, Link } from '@inertiajs/react';
import ProfileLayout from '@/Pages/Profile/Layout';
import { Plus, Clock, CheckCircle2, XCircle, AlertCircle, ChevronRight, ChevronLeft, MessageSquare, ToolCase } from 'lucide-react';

export default function Index({ tickets, hasActiveRentals }) {
    const { items, pagination } = tickets;
    const getStatusIcon = (status) => {
        switch (status) {
            case 'pending': return <Clock className="h-5 w-5 text-amber-500" />;
            case 'approved': return <CheckCircle2 className="h-5 w-5 text-blue-500" />;
            case 'rejected': return <XCircle className="h-5 w-5 text-rose-500" />;
            case 'in_progress': return <AlertCircle className="h-5 w-5 text-primary" />;
            case 'resolved': return <CheckCircle2 className="h-5 w-5 text-emerald-500" />;
            default: return <Clock className="h-5 w-5 text-slate-400" />;
        }
    };

    const getStatusColor = (status) => {
        switch (status) {
            case 'pending': return 'bg-amber-50 text-amber-700 border-amber-100';
            case 'approved': return 'bg-blue-50 text-blue-700 border-blue-100';
            case 'rejected': return 'bg-rose-50 text-rose-700 border-rose-100';
            case 'in_progress': return 'bg-primary/10 text-primary border-primary/10';
            case 'resolved': return 'bg-emerald-50 text-emerald-700 border-emerald-100';
            default: return 'bg-slate-50 text-slate-700 border-slate-100';
        }
    };

    return (
        <ProfileLayout>
            <Head title="Maintenance Tickets" />

            <div className="flex flex-col gap-6">
                {/* Header Section */}
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h2 className="text-2xl font-bold text-slate-900 font-display">Maintenance Tickets</h2>
                        <p className="mt-1 text-slate-500">Track and manage your maintenance requests</p>
                    </div>
                    <Link
                        href={route('profile.maintenance.create')}
                        className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-primary/20 transition-all hover:bg-primary/90 hover:scale-[1.02] active:scale-95"
                    >
                        <Plus className="h-4 w-4" />
                        Raise New Ticket
                    </Link>
                </div>

                {/* Tickets Grid/List */}
                {items && items.length > 0 ? (
                    <div className="grid gap-4">
                        {items.map((ticket) => (
                            <Link
                                key={ticket.id}
                                href={route('profile.maintenance.show', ticket.id)}
                                className="group relative flex flex-col gap-4 rounded-2xl border border-slate-100 bg-white p-5 transition-all hover:border-primary/20 hover:shadow-md sm:flex-row sm:items-center"
                            >
                                {/* Status Icon (Mobile Desktop) */}
                                <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border ${getStatusColor(ticket.status)} transition-colors group-hover:bg-opacity-80`}>
                                    {getStatusIcon(ticket.status)}
                                </div>

                                <div className="flex-1 space-y-1">
                                    <div className="flex flex-wrap items-center gap-2">
                                        <h3 className="font-bold text-slate-900">{ticket.ticket_no} - {ticket.inventory_unit?.model_number || 'Unit ID: ' + ticket.inventory_unit_id}</h3>
                                        <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold capitalize ${getStatusColor(ticket.status)}`}>
                                            {ticket.status.replace('_', ' ')}
                                        </span>
                                    </div>
                                    <p className="line-clamp-1 text-sm text-slate-500">
                                        {ticket.problem_description}
                                    </p>
                                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-400">
                                        <span className="flex items-center gap-1">
                                            <Clock className="h-3 w-3" />
                                            {new Date(ticket.created_at).toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' })}
                                        </span>
                                        {ticket.rental_order && (
                                            <span className="flex items-center gap-1">
                                                <MessageSquare className="h-3 w-3" />
                                                Order: {ticket.rental_order.order_no}
                                            </span>
                                        )}
                                    </div>
                                </div>

                                <div className="flex items-center gap-2 self-end sm:self-center">
                                    <ChevronRight className="h-5 w-5 text-slate-300 transition-transform group-hover:translate-x-1 group-hover:text-primary" />
                                </div>
                            </Link>
                        ))}

                        {/* Pagination Footer */}
                        {pagination.total_pages > 1 && (
                            <div className="mt-10 flex items-center justify-between border-t border-slate-100 pt-8">
                                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest font-display">
                                    Showing {pagination.from} - {pagination.to} of {pagination.total}
                                </p>

                                <div className="flex items-center gap-2">
                                    {/* Previous Page */}
                                    {pagination.current_page > 1 ? (
                                        <Link
                                            href={`?page=${pagination.current_page - 1}`}
                                            className="p-2 rounded-xl bg-white border border-slate-200 hover:border-primary hover:text-primary transition-all shadow-sm"
                                        >
                                            <ChevronLeft className="w-5 h-5" />
                                        </Link>
                                    ) : (
                                        <div className="p-2 rounded-xl bg-slate-50 border border-slate-100 text-slate-300 cursor-not-allowed">
                                            <ChevronLeft className="w-5 h-5" />
                                        </div>
                                    )}

                                    {/* Page Numbers */}
                                    <div className="bg-white border border-slate-200 rounded-xl px-4 py-2 text-sm font-black text-slate-700 shadow-sm font-display">
                                        {pagination.current_page} <span className="text-slate-300 px-1">/</span> {pagination.last_page}
                                    </div>

                                    {/* Next Page */}
                                    {pagination.has_more_pages ? (
                                        <Link
                                            href={`?page=${pagination.current_page + 1}`}
                                            className="p-2 rounded-xl bg-white border border-slate-200 hover:border-primary hover:text-primary transition-all shadow-sm"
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
                ) : (
                    <div className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-200 py-16 text-center">
                        <div className="mb-4 rounded-full bg-slate-100 p-4">
                            <ToolCase className="h-8 w-8 text-slate-400" />
                        </div>
                        {!hasActiveRentals ? (
                            <>
                                <h3 className="text-lg font-bold text-slate-900">No rentals found</h3>
                                <p className="mt-1 max-w-xs text-sm text-slate-500">
                                    You don't have any active rentals. Please rent a product first to raise a maintenance ticket.
                                </p>
                                <Link
                                    href={route('home')}
                                    className="mt-6 inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-2.5 text-sm font-semibold text-white transition-all hover:bg-primary/90 shadow-lg shadow-primary/20"
                                >
                                    Browse Products
                                </Link>
                            </>
                        ) : (
                            <>
                                <h3 className="text-lg font-bold text-slate-900">No tickets found</h3>
                                <p className="mt-1 max-w-xs text-sm text-slate-500">
                                    You haven't raised any maintenance tickets yet. If you're experiencing issues with your units, raise a ticket.
                                </p>
                                <Link
                                    href={route('profile.maintenance.create')}
                                    className="mt-6 inline-flex items-center gap-2 rounded-xl bg-slate-900 px-6 py-2.5 text-sm font-semibold text-white transition-all hover:bg-slate-800"
                                >
                                    <Plus className="h-4 w-4" />
                                    Raise Your First Ticket
                                </Link>
                            </>
                        )}
                    </div>
                )}
            </div>
        </ProfileLayout >
    );
}
