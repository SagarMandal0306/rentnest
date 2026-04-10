import React, { useState } from "react";
import AdminLayout from "@/Layouts/AdminLayout";
import { Head, Link, useForm } from "@inertiajs/react";
import {
    ArrowLeft, Clock, CheckCircle2, XCircle, AlertCircle,
    MessageSquare, Info, Calendar, User, Phone, Mail,
    ToolCase, Package, ExternalLink, Save
} from "lucide-react";
import { Badge } from "@/Components/ui/badge";
import { Button } from "@/Components/ui/button";
import { Separator } from "@/Components/ui/separator";
import { Textarea } from "@/Components/ui/textarea";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/Components/ui/select";
import ConfirmAction from "@/Components/ConfirmAction";

export default function Show({ ticket }) {
    const [confirmOpen, setConfirmOpen] = useState(false);

    const { data, setData, patch, processing, errors } = useForm({
        status: ticket.status,
        admin_note: ticket.admin_note || "",
    });

    const getStatusConfig = (status) => {
        const configs = {
            pending: {
                label: 'Pending',
                badge: "bg-amber-50 text-amber-700 border-amber-200",
                icon: Clock
            },
            approved: {
                label: 'Approved',
                badge: "bg-blue-50 text-blue-700 border-blue-200",
                icon: CheckCircle2
            },
            rejected: {
                label: 'Rejected',
                badge: "bg-rose-50 text-rose-700 border-rose-200",
                icon: XCircle
            },
            in_progress: {
                label: 'In Progress',
                badge: "bg-primary/10 text-primary border-primary/20",
                icon: AlertCircle
            },
            resolved: {
                label: 'Resolved',
                badge: "bg-emerald-50 text-emerald-700 border-emerald-200",
                icon: CheckCircle2
            },
        };
        return configs[status.toLowerCase()] || { label: status, badge: "bg-slate-50 text-slate-700 border-slate-200", icon: Info };
    };

    const handleSubmit = () => {
        patch(route('admin.maintenance_tickets.update', ticket.id), {
            onSuccess: () => setConfirmOpen(false),
        });
    };

    const statusConfig = getStatusConfig(ticket.status);
    const StatusIcon = statusConfig.icon;

    return (
        <AdminLayout title={`Ticket ${ticket.ticket_no}`}>
            <Head title={`Admin | Ticket Details ${ticket.ticket_no}`} />

            <div className="max-w-7xl mx-auto py-6">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                    <div className="flex items-center gap-4">
                        <Link
                            href={route('admin.maintenance_tickets.index')}
                            className="p-2.5 rounded-xl bg-white border border-slate-200 text-slate-500 hover:text-indigo-600 hover:border-indigo-100 transition-all shadow-sm"
                        >
                            <ArrowLeft className="w-5 h-5" />
                        </Link>
                        <div>
                            <div className="flex items-center gap-3 mb-1">
                                <h1 className="text-2xl font-black text-slate-900">Ticket {ticket.ticket_no}</h1>
                                <Badge className={`capitalize rounded-lg px-2.5 py-0.5 border shadow-none ${statusConfig.badge}`}>
                                    {ticket.status.replace('_', ' ')}
                                </Badge>
                            </div>
                            <p className="text-slate-500 text-sm font-medium">
                                Raised on {new Date(ticket.created_at).toLocaleString('en-IN', {
                                    dateStyle: 'long',
                                    timeStyle: 'short'
                                })}
                            </p>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Main Content */}
                    <div className="lg:col-span-2 space-y-6">
                        {/* Problem Details */}
                        <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-slate-100">
                            <h3 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-6 flex items-center gap-2">
                                <MessageSquare className="w-4 h-4" />
                                Problem Description
                            </h3>
                            <div className="rounded-2xl bg-slate-50 p-6 border border-slate-100">
                                <p className="text-slate-700 whitespace-pre-wrap leading-relaxed italic">
                                    "{ticket.problem_description}"
                                </p>
                            </div>

                            {ticket.media && ticket.media.length > 0 && (
                                <div className="mt-8">
                                    <h4 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-4">Attached Media</h4>
                                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                                        {ticket.media.map((item) => (
                                            <a
                                                key={item.id}
                                                href={item.file_url}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="group relative aspect-square overflow-hidden rounded-2xl border border-slate-200 shadow-sm"
                                            >
                                                <img
                                                    src={item.file_url}
                                                    alt="Ticket Media"
                                                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                                                />
                                                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                                    <ExternalLink className="w-6 h-6 text-white" />
                                                </div>
                                            </a>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Admin Response Form */}
                        <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-slate-100">
                            <h3 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-6 flex items-center gap-2">
                                <Save className="w-4 h-4 text-indigo-500" />
                                Admin Response
                            </h3>
                            <div className="space-y-6">
                                <div>
                                    <label className="block text-sm font-bold text-slate-700 mb-2">Update Status</label>
                                    <Select
                                        value={data.status}
                                        onValueChange={(val) => setData('status', val)}
                                    >
                                        <SelectTrigger className="w-full rounded-xl border-slate-200">
                                            <SelectValue placeholder="Select Status" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="pending">Pending</SelectItem>
                                            <SelectItem value="approved">Approved</SelectItem>
                                            <SelectItem value="in_progress">In Progress</SelectItem>
                                            <SelectItem value="resolved">Resolved</SelectItem>
                                            <SelectItem value="rejected">Rejected</SelectItem>
                                        </SelectContent>
                                    </Select>
                                    {errors.status && <p className="mt-1 text-xs text-rose-500 font-bold">{errors.status}</p>}
                                </div>

                                <div>
                                    <label className="block text-sm font-bold text-slate-700 mb-2">Admin Note / Instructions</label>
                                    <Textarea
                                        value={data.admin_note}
                                        onChange={(e) => setData('admin_note', e.target.value)}
                                        placeholder="Add internal notes or customer instructions..."
                                        className="min-h-[120px] rounded-xl border-slate-200 bg-slate-50/30 focus:bg-white transition-colors"
                                    />
                                    {errors.admin_note && <p className="mt-1 text-xs text-rose-500 font-bold">{errors.admin_note}</p>}
                                </div>

                                <div className="flex justify-end">
                                    <Button
                                        onClick={() => setConfirmOpen(true)}
                                        disabled={processing}
                                        className="rounded-xl bg-indigo-600 hover:bg-indigo-700 shadow-lg shadow-indigo-100 px-8"
                                    >
                                        Update Ticket
                                    </Button>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Sidebar */}
                    <div className="space-y-6">
                        {/* Customer Info */}
                        <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-slate-100">
                            <h3 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-6 flex items-center gap-2">
                                <User className="w-4 h-4" />
                                Customer Info
                            </h3>
                            <div className="space-y-4">
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 font-bold">
                                        {ticket.user?.name?.charAt(0)}
                                    </div>
                                    <div>
                                        <p className="font-bold text-slate-900 leading-none">{ticket.user?.name}</p>
                                        <p className="text-xs text-slate-500 mt-1">Customer since {new Date(ticket.user?.created_at).getFullYear()}</p>
                                    </div>
                                </div>
                                <Separator className="bg-slate-50" />
                                <div className="space-y-3">
                                    <div className="flex items-center gap-3 text-sm text-slate-600">
                                        <Mail className="w-4 h-4 text-slate-400" />
                                        {ticket.user?.email}
                                    </div>
                                    <div className="flex items-center gap-3 text-sm text-slate-600">
                                        <Phone className="w-4 h-4 text-slate-400" />
                                        {ticket.user?.phone || 'N/A'}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Unit Info */}
                        <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-slate-100">
                            <h3 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-6 flex items-center gap-2">
                                <ToolCase className="w-4 h-4" />
                                Unit & Order
                            </h3>
                            <div className="space-y-4">
                                <div>
                                    <p className="text-[10px] text-slate-400 font-black uppercase mb-1">Assigned Unit</p>
                                    <p className="text-sm font-bold text-slate-900">{ticket.inventory_unit?.variant?.name || 'Unknown Unit'}</p>
                                    <p className="text-xs font-mono text-slate-500 mt-0.5">S/N: {ticket.inventory_unit?.serial_number}</p>
                                </div>
                                <Separator className="bg-slate-50" />
                                <div>
                                    <p className="text-[10px] text-slate-400 font-black uppercase mb-1">Related Order</p>
                                    <Link
                                        href={route('admin.orders.show', ticket.rental_order?.id)}
                                        className="text-sm font-bold text-indigo-600 hover:underline flex items-center gap-1"
                                    >
                                        Order #{ticket.rental_order?.order_no}
                                        <ExternalLink className="w-3 h-3" />
                                    </Link>
                                </div>
                                <Separator className="bg-slate-50" />
                                {ticket.resolved_at && (
                                    <div>
                                        <p className="text-[10px] text-slate-400 font-black uppercase mb-1">Resolved At</p>
                                        <p className="text-xs font-bold text-emerald-600">
                                            {new Date(ticket.resolved_at).toLocaleString('en-IN', {
                                                dateStyle: 'medium',
                                                timeStyle: 'short'
                                            })}
                                        </p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <ConfirmAction
                open={confirmOpen}
                onOpenChange={setConfirmOpen}
                title="Update Ticket Details?"
                description="This will update the status and admin notes for this ticket. The customer will be able to see these updates in their profile."
                confirmText="Update Now"
                onConfirm={handleSubmit}
            />
        </AdminLayout>
    );
}
