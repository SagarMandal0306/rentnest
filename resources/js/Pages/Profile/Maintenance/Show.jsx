import React from 'react';
import { Head, Link } from '@inertiajs/react';
import ProfileLayout from '@/Pages/Profile/Layout';
import { ArrowLeft, Clock, CheckCircle2, XCircle, AlertCircle, MessageSquare, Info, Calendar, ToolCase } from 'lucide-react';

export default function Show({ ticket }) {
    const getStatusIcon = (status) => {
        switch (status) {
            case 'pending': return <Clock className="h-6 w-6 text-amber-500" />;
            case 'approved': return <CheckCircle2 className="h-6 w-6 text-blue-500" />;
            case 'rejected': return <XCircle className="h-6 w-6 text-rose-500" />;
            case 'in_progress': return <AlertCircle className="h-6 w-6 text-primary" />;
            case 'resolved': return <CheckCircle2 className="h-6 w-6 text-emerald-500" />;
            default: return <Clock className="h-6 w-6 text-slate-400" />;
        }
    };

    const getStatusColor = (status) => {
        switch (status) {
            case 'pending': return 'bg-amber-50 text-amber-700 border-amber-200';
            case 'approved': return 'bg-blue-50 text-blue-700 border-blue-200';
            case 'rejected': return 'bg-rose-50 text-rose-700 border-rose-200';
            case 'in_progress': return 'bg-primary/10 text-primary border-primary/20';
            case 'resolved': return 'bg-emerald-50 text-emerald-700 border-emerald-200';
            default: return 'bg-slate-50 text-slate-700 border-slate-200';
        }
    };

    return (
        <ProfileLayout>
            <Head title={`Ticket ${ticket.ticket_no}`} />

            <div className="flex flex-col gap-8">
                {/* Header Card */}
                <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-center gap-4">
                        <Link
                            href={route('profile.maintenance.index')}
                            className="rounded-xl border border-slate-200 p-2 text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900"
                        >
                            <ArrowLeft className="h-5 w-5" />
                        </Link>
                        <div>
                            <div className="flex items-center gap-3">
                                <h2 className="text-2xl font-bold text-slate-900 font-display">Ticket {ticket.ticket_no}</h2>
                                <span className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-bold capitalize ${getStatusColor(ticket.status)}`}>
                                    {ticket.status.replace('_', ' ')}
                                </span>
                            </div>
                            <p className="mt-1 text-slate-500">Raised on {new Date(ticket.created_at).toLocaleDateString('en-US', { month: 'long', day: '2-digit', year: 'numeric' })}</p>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
                    {/* Main Content */}
                    <div className="lg:col-span-2 space-y-8">
                        {/* Problem Details */}
                        <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm sm:p-8">
                            <h3 className="flex items-center gap-2 text-lg font-bold text-slate-900">
                                <MessageSquare className="h-5 w-5 text-primary" />
                                Problem Description
                            </h3>
                            <div className="mt-4 rounded-xl bg-slate-50 p-5">
                                <p className="text-slate-700 whitespace-pre-wrap leading-relaxed">
                                    {ticket.problem_description}
                                </p>
                            </div>

                            {ticket.media && ticket.media.length > 0 && (
                                <div className="mt-8">
                                    <h4 className="mb-4 text-sm font-bold text-slate-700">Attached Media</h4>
                                    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                                        {ticket.media.map((item) => (
                                            <a
                                                key={item.id}
                                                href={item.file_url}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="group relative aspect-square overflow-hidden rounded-xl border border-slate-200"
                                            >
                                                <img
                                                    src={item.file_url}
                                                    alt="Ticket Media"
                                                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                                                />
                                                <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition-opacity group-hover:opacity-100">
                                                    <span className="text-xs font-bold text-white">View Full Size</span>
                                                </div>
                                            </a>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Admin Response Section (if exists) */}
                        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
                            <h3 className="flex items-center gap-2 text-lg font-bold text-slate-900">
                                <Info className="h-5 w-5 text-slate-600" />
                                Admin Note
                            </h3>
                            {ticket.admin_note ? (
                                <div className="mt-4 rounded-xl bg-white p-5 border border-slate-200">
                                    <p className="text-slate-700 italic">
                                        "{ticket.admin_note}"
                                    </p>
                                    <div className="mt-4 flex items-center justify-between text-xs text-slate-400">
                                        <span className="font-medium">Responded by Admin Team</span>
                                        {ticket.resolved_at && (
                                            <span>Resolved on {new Date(ticket.resolved_at).toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' })}</span>
                                        )}
                                    </div>
                                </div>
                            ) : (
                                <p className="mt-4 text-sm text-slate-500">
                                    No response from admin yet. We usually respond within 24 hours.
                                </p>
                            )}
                        </div>
                    </div>

                    {/* Sidebar: Unit & Order Info */}
                    <div className="space-y-6">
                        <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
                            <h3 className="flex items-center gap-2 font-bold text-slate-900">
                                <ToolCase className="h-5 w-5 text-slate-400" />
                                Unit Information
                            </h3>
                            <div className="mt-4 space-y-4">
                                <div>
                                    <span className="text-xs font-medium uppercase tracking-wider text-slate-400">Unit Name/Model</span>
                                    <p className="mt-0.5 text-sm font-bold text-slate-900">
                                        {ticket.inventory_unit?.model_number || 'Unit ID: ' + ticket.inventory_unit_id}
                                    </p>
                                </div>
                                <div>
                                    <span className="text-xs font-medium uppercase tracking-wider text-slate-400">Serial Number</span>
                                    <p className="mt-0.5 text-sm font-medium text-slate-700">
                                        {ticket.inventory_unit?.serial_number || 'N/A'}
                                    </p>
                                </div>
                                <div className="pt-4 border-t border-slate-100">
                                    <span className="text-xs font-medium uppercase tracking-wider text-slate-400">Related Order</span>
                                    <div className="mt-2 flex items-center justify-between rounded-xl bg-slate-50 p-3">
                                        <div className="space-y-0.5">
                                            <p className="text-xs font-bold text-slate-900">#{ticket.rental_order?.order_no}</p>
                                            <p className="text-[10px] text-slate-500">
                                                {ticket.rental_order?.created_at && new Date(ticket.rental_order.created_at).toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' })}
                                            </p>
                                        </div>
                                        <Link
                                            href={route('profile.rentals')} // Or order receipt if available
                                            className="text-xs font-bold text-primary hover:underline"
                                        >
                                            View Order
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="rounded-2xl bg-primary/5 p-6 border border-primary/10">
                            <h4 className="flex items-center gap-2 font-bold text-primary">
                                <Clock className="h-5 w-5" />
                                Timeline
                            </h4>
                            <div className="mt-4 relative space-y-6 pl-6 before:absolute before:left-2 before:top-2 before:bottom-2 before:w-0.5 before:bg-primary/20">
                                <div className="relative">
                                    <div className="absolute -left-[1.85rem] top-1.5 h-3 w-3 rounded-full bg-primary ring-4 ring-white"></div>
                                    <p className="text-xs font-bold text-slate-900">Ticket Raised</p>
                                    <p className="text-[10px] text-slate-500">{new Date(ticket.created_at).toLocaleString('en-US', { month: 'short', day: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit', hour12: false })}</p>
                                </div>
                                {ticket.resolved_at && (
                                    <div className="relative">
                                        <div className="absolute -left-[1.85rem] top-1.5 h-3 w-3 rounded-full bg-emerald-500 ring-4 ring-white"></div>
                                        <p className="text-xs font-bold text-slate-900">Ticket Resolved</p>
                                        <p className="text-[10px] text-slate-500">{new Date(ticket.resolved_at).toLocaleString('en-US', { month: 'short', day: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit', hour12: false })}</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </ProfileLayout>
    );
}
