import React, { useState } from "react";
import AdminLayout from "@/Layouts/AdminLayout";
import { Head, Link, router } from "@inertiajs/react";
import {
    CheckCircle2, Package, MapPin, CreditCard, Printer,
    ArrowLeft, Calendar, ShieldCheck, Info, Truck,
    Download, Share2, ReceiptText, QrCode, XCircle,
    AlertCircle, User, Phone, Mail, Clock, Trash2, Plus, ShieldAlert, Eye
} from 'lucide-react';
import { Badge } from "@/Components/ui/badge";
import { Button } from "@/Components/ui/button";
import { Separator } from "@/Components/ui/separator";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/Components/ui/dropdown-menu";
import ConfirmAction from "@/Components/ConfirmAction";
import Modal from "@/Components/Modal";
import { Input } from "@/Components/ui/input";
import { Label } from "@/Components/ui/label";

export default function Show({ order, availableUnits }) {
    const [confirmConfig, setConfirmConfig] = useState({
        open: false,
        title: "",
        description: "",
        onConfirm: () => { },
        variant: "default",
        confirmText: "Confirm"
    });
    const [showInstallationModal, setShowInstallationModal] = useState(false);
    const [installationDate, setInstallationDate] = useState(new Date().toISOString().split('T')[0]);

    const handleUnassign = (assignmentId) => {
        setConfirmConfig({
            open: true,
            title: "Unassign Unit?",
            description: "Are you sure you want to unassign this unit? It will be returned to the available inventory and can be assigned to other orders.",
            confirmText: "Unassign Unit",
            variant: "destructive",
            onConfirm: () => {
                router.delete(route('admin.orders.unassign_unit', { order: order.id, assignment: assignmentId }));
            }
        });
    };

    const handleAssign = (unitId) => {
        router.post(route('admin.orders.assign_unit', order.id), {
            inventory_unit_id: unitId
        });
    };

    const handleStatusUpdate = (newStatus) => {
        const statusLabels = {
            draft: 'Draft',
            approved: 'Approved',
            installed: 'Installed',
            active: 'Active',
            completed: 'Completed',
            rejected: 'Rejected',
            cancelled: 'Cancelled'
        };

        if (newStatus === 'approved') {
            setShowInstallationModal(true);
            return;
        }

        setConfirmConfig({
            open: true,
            title: `Update Status to ${statusLabels[newStatus]}?`,
            description: `Are you sure you want to transition this order to the "${statusLabels[newStatus]}" stage?`,
            confirmText: "Update Status",
            variant: newStatus === 'cancelled' || newStatus === 'rejected' ? "destructive" : "default",
            onConfirm: () => {
                router.patch(route('admin.orders.update_status', order.id), {
                    status: newStatus
                });
            }
        });
    };

    const confirmApproval = () => {
        router.patch(route('admin.orders.update_status', order.id), {
            status: 'approved',
            installation_date: installationDate
        }, {
            onSuccess: () => setShowInstallationModal(false)
        });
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

    const formatCurrency = (amount) => {
        return new Intl.NumberFormat("en-IN", {
            style: "currency",
            currency: "INR",
            maximumFractionDigits: 0,
        }).format(amount);
    };

    const handlePrint = () => {
        window.print();
    };

    return (
        <AdminLayout title={`Order #${order.order_no}`}>
            <Head title={`Admin | Order Details #${order.order_no}`} />

            <div id="admin-web-view" className="max-w-7xl mx-auto py-6 print:hidden">
                {/* Top Header */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                    <div className="flex items-center gap-4">
                        <Link
                            href={route('admin.orders.index')}
                            className="p-2.5 rounded-xl bg-white border border-slate-200 text-slate-500 hover:text-indigo-600 hover:border-indigo-100 transition-all shadow-sm"
                        >
                            <ArrowLeft className="w-5 h-5" />
                        </Link>
                        <div>
                            <div className="flex items-center gap-3 mb-1">
                                <h1 className="text-2xl font-black text-slate-900">Order #{order.order_no}</h1>
                                <Badge className={`capitalize rounded-lg px-2.5 py-0.5 border shadow-none ${statusConfig.badge}`}>
                                    {order.status}
                                </Badge>
                            </div>
                            <p className="text-slate-500 text-sm font-medium">
                                Created on {new Date(order.created_at).toLocaleString('en-IN', {
                                    dateStyle: 'long',
                                    timeStyle: 'short'
                                })}
                            </p>
                        </div>
                    </div>
                    <div className="flex items-center gap-3">
                        <Button variant="outline" className="rounded-xl border-slate-200" onClick={handlePrint}>
                            <Printer className="w-4 h-4 mr-2" />
                            Print Details
                        </Button>
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button className="rounded-xl bg-indigo-600 hover:bg-indigo-700 shadow-lg shadow-indigo-100 min-w-[140px]">
                                    Update Status
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end" className="w-56 rounded-xl">
                                <DropdownMenuLabel>Change Order Status</DropdownMenuLabel>
                                <DropdownMenuSeparator />
                                {[
                                    { value: 'draft', label: 'Draft', color: 'text-slate-600' },
                                    { value: 'approved', label: 'Approve Order', color: 'text-emerald-600' },
                                    { value: 'installed', label: 'Mark as Installed', color: 'text-cyan-600' },
                                    { value: 'active', label: 'Activate Order', color: 'text-green-600' },
                                    { value: 'completed', label: 'Complete Order', color: 'text-slate-500' },
                                ].map((item) => (
                                    <DropdownMenuItem
                                        key={item.value}
                                        className={`cursor-pointer font-bold ${item.color}`}
                                        onClick={() => handleStatusUpdate(item.value)}
                                        disabled={order.status.toLowerCase() === item.value}
                                    >
                                        {item.label}
                                    </DropdownMenuItem>
                                ))}
                                <DropdownMenuSeparator />
                                <DropdownMenuItem
                                    className="cursor-pointer font-bold text-orange-600 focus:text-orange-600 focus:bg-orange-50"
                                    onClick={() => handleStatusUpdate('rejected')}
                                    disabled={order.status.toLowerCase() === 'rejected'}
                                >
                                    Reject Order
                                </DropdownMenuItem>
                                <DropdownMenuItem
                                    className="cursor-pointer font-bold text-rose-600 focus:text-rose-600 focus:bg-rose-50"
                                    onClick={() => handleStatusUpdate('cancelled')}
                                    disabled={order.status.toLowerCase() === 'cancelled'}
                                >
                                    Cancel Order
                                </DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Left & Middle: Order Content */}
                    <div className="lg:col-span-2 space-y-6">
                        {/* Progress Tracker */}
                        <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-slate-100">
                            <h3 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-8 flex items-center gap-2">
                                <Clock className="w-4 h-4" />
                                Order Progression
                            </h3>
                            <div className="flex items-center justify-between relative px-4">
                                <div className="absolute top-1/2 left-0 w-full h-0.5 bg-slate-100 -translate-y-1/2 z-0"></div>
                                {progressSteps.map((step, i) => (
                                    <div key={i} className="relative z-10 flex flex-col items-center gap-2">
                                        <div className={`p-2.5 rounded-full ${step.isError
                                            ? 'bg-rose-600 text-white shadow-md shadow-rose-100'
                                            : step.active
                                                ? 'bg-indigo-600 text-white shadow-md shadow-indigo-100'
                                                : 'bg-white text-slate-300 border border-slate-200'
                                            }`}>
                                            <step.icon className="w-5 h-5" />
                                        </div>
                                        <span className={`text-[10px] font-black uppercase tracking-tighter ${step.isError ? 'text-rose-600' : step.active ? 'text-indigo-600' : 'text-slate-400'
                                            }`}>
                                            {step.label}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Product Details */}
                        <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-slate-100">
                            <h3 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-8 flex items-center gap-2">
                                <Package className="w-4 h-4" />
                                Rental Items
                            </h3>
                            <div className="flex items-start gap-6">
                                <div className="w-24 h-24 bg-slate-50 rounded-2xl border border-slate-100 p-3 flex-shrink-0">
                                    <img
                                        src={order.package?.variant?.rental_product?.image_url}
                                        alt={order.package?.variant?.rental_product?.name}
                                        className="w-full h-full object-contain"
                                    />
                                </div>
                                <div className="flex-1">
                                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                                        <div>
                                            <h4 className="text-xl font-black text-slate-900 leading-tight">
                                                {order.package?.variant?.rental_product?.name}
                                            </h4>
                                            <p className="text-indigo-600 font-bold text-sm uppercase tracking-wide">
                                                {order.package?.variant?.name}
                                            </p>
                                        </div>
                                        <div className="flex gap-2">
                                            <Badge variant="secondary" className="rounded-lg py-1 px-3">
                                                {order.package?.duration_months} Months Tenure
                                            </Badge>
                                            <Badge variant="secondary" className="rounded-lg py-1 px-3 text-indigo-600 bg-indigo-50 border-indigo-100">
                                                Qty: {order.units}
                                            </Badge>
                                        </div>
                                    </div>

                                    {/* Assigned Units */}
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        {order.assignments?.map((assignment, idx) => (
                                            <div key={idx} className="flex items-center justify-between p-4 rounded-xl bg-slate-50/50 border border-slate-100 group relative">
                                                <div>
                                                    <p className="text-[10px] text-slate-400 font-bold uppercase mb-0.5">Asset Tag</p>
                                                    <p className="font-mono text-xs font-bold text-slate-700">{assignment.unit?.serial_number}</p>
                                                </div>
                                                <div className="flex items-center gap-2">
                                                    <Badge variant="outline" className="text-[10px] bg-white">
                                                        {assignment.unit?.condition || 'N/A'}
                                                    </Badge>
                                                    <Button
                                                        variant="ghost"
                                                        size="icon"
                                                        className="h-8 w-8 text-rose-500 hover:text-rose-600 hover:bg-rose-50 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity"
                                                        onClick={() => handleUnassign(assignment.id)}
                                                    >
                                                        <Trash2 className="w-4 h-4" />
                                                    </Button>
                                                </div>
                                            </div>
                                        ))}

                                        {/* Assignment Slot if units needed and order is active */}
                                        {order.assignments?.length < order.units && !['cancelled', 'rejected'].includes(order.status.toLowerCase()) && (
                                            <DropdownMenu>
                                                <DropdownMenuTrigger asChild>
                                                    <button className="flex flex-col items-center justify-center p-4 rounded-xl border-2 border-dashed border-slate-200 hover:border-indigo-300 hover:bg-indigo-50/30 transition-all text-slate-400 hover:text-indigo-600 gap-1 min-h-[74px]">
                                                        <Plus className="w-5 h-5" />
                                                        <span className="text-[10px] font-black uppercase">Assign Unit</span>
                                                    </button>
                                                </DropdownMenuTrigger>
                                                <DropdownMenuContent align="end" className="w-64 rounded-xl">
                                                    <DropdownMenuLabel>Available {order.package?.variant?.name}</DropdownMenuLabel>
                                                    {availableUnits.length > 0 ? (
                                                        availableUnits.map((unit) => (
                                                            <DropdownMenuItem
                                                                key={unit.id}
                                                                className="cursor-pointer flex flex-col items-start gap-1 py-3"
                                                                onClick={() => handleAssign(unit.id)}
                                                            >
                                                                <div className="font-bold text-sm">#{unit.serial_number}</div>
                                                                <div className="text-[10px] text-slate-500 uppercase font-black">
                                                                    {unit.brand} • {unit.condition}
                                                                </div>
                                                            </DropdownMenuItem>
                                                        ))
                                                    ) : (
                                                        <div className="p-4 text-center text-xs text-slate-500 italic">
                                                            No available units in stock.
                                                        </div>
                                                    )}
                                                </DropdownMenuContent>
                                            </DropdownMenu>
                                        )}

                                        {order.assignments?.length < order.units && (
                                            ['cancelled', 'rejected'].includes(order.status.toLowerCase()) ? (
                                                <div className="col-span-2 p-6 rounded-2xl bg-rose-50 border border-rose-100 flex flex-col items-center text-center mt-2">
                                                    <XCircle className="w-8 h-8 text-rose-500 mb-2" />
                                                    <p className="text-sm font-bold text-rose-900 uppercase">Order {order.status}</p>
                                                    <p className="text-xs text-rose-700">This order has been {order.status.toLowerCase()}. Unit assignment is disabled.</p>
                                                </div>
                                            ) : order.assignments?.length === 0 && (
                                                <div className="col-span-2 p-6 rounded-2xl bg-amber-50 border border-amber-100 flex flex-col items-center text-center mt-2">
                                                    <AlertCircle className="w-8 h-8 text-amber-500 mb-2" />
                                                    <p className="text-sm font-bold text-amber-900 uppercase">Awaiting Assignment</p>
                                                    <p className="text-xs text-amber-700">Select available units from the inventory to fulfill this order.</p>
                                                </div>
                                            )
                                        )}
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
                                            <span className="text-[10px] font-black uppercase tracking-widest text-indigo-600">Initial Booking</span>
                                            <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Tenure Completion</span>
                                        </div>
                                    </div>

                                    {/* Installment Grid/Timeline */}
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                        {order.payments.map((payment, idx) => (
                                            <div key={idx} className={`p-4 rounded-2xl border transition-all ${payment.status === 'paid'
                                                ? 'bg-emerald-50/30 border-emerald-100'
                                                : 'bg-white border-slate-100'
                                                }`}>
                                                <div className="flex items-center justify-between gap-4">
                                                    <div className="flex items-center gap-3">
                                                        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-black ${payment.status === 'paid'
                                                            ? 'bg-emerald-100 text-emerald-600'
                                                            : 'bg-slate-100 text-slate-400'
                                                            }`}>
                                                            {payment.month_number || 'B'}
                                                        </div>
                                                        <div>
                                                            <div className="flex items-center gap-2">
                                                                <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-0.5">
                                                                    {payment.type === 'booking' ? 'Initial Booking' : `Month ${payment.month_number} Rent`}
                                                                </p>
                                                                {payment.transaction_id && (
                                                                    <Link
                                                                        href={route('admin.transactions.show', payment.transaction_id)}
                                                                        className="p-1 rounded-md hover:bg-slate-100 text-indigo-600 transition-colors"
                                                                        title="View Transaction Details"
                                                                    >
                                                                        <Eye className="w-3 h-3" />
                                                                    </Link>
                                                                )}
                                                            </div>
                                                            <p className="text-sm font-bold text-slate-800">{formatCurrency(payment.amount)}</p>
                                                        </div>
                                                    </div>
                                                    <div className="text-right">
                                                        <p className="text-[9px] font-black uppercase tracking-tighter text-slate-400 mb-1">
                                                            {payment.status === 'paid' ? 'Received On' : 'Estimated Due'}
                                                        </p>
                                                        <p className={`text-[10px] font-bold ${payment.status === 'paid' ? 'text-emerald-600' : 'text-slate-600'
                                                            }`}>
                                                            {payment.status === 'paid' ? payment.paid_at : payment.due_date}
                                                        </p>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Customer Information Section */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-slate-100">
                                <h3 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-6 flex items-center gap-2">
                                    <User className="w-4 h-4" />
                                    Customer Info
                                </h3>
                                <div className="space-y-4">
                                    <div className="flex items-center gap-4">
                                        <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 font-bold">
                                            {order.user?.name?.charAt(0)}
                                        </div>
                                        <div>
                                            <p className="font-bold text-slate-900 leading-none">{order.user?.name}</p>
                                            <p className="text-xs text-slate-500 mt-1">Order Limit: High</p>
                                        </div>
                                    </div>
                                    <Separator className="bg-slate-50" />
                                    <div className="space-y-3">
                                        <div className="flex items-center gap-3 text-sm text-slate-600">
                                            <Mail className="w-4 h-4 text-slate-400" />
                                            {order.user?.email}
                                        </div>
                                        <div className="flex items-center gap-3 text-sm text-slate-600">
                                            <Phone className="w-4 h-4 text-slate-400" />
                                            {order.user?.phone || 'No phone provided'}
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-slate-100">
                                <h3 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-6 flex items-center gap-2">
                                    <MapPin className="w-4 h-4 text-indigo-600" />
                                    Delivery Address
                                </h3>
                                {order.address ? (
                                    <div>
                                        <p className="font-bold text-slate-900 mb-1">{order.address.full_name}</p>
                                        <p className="text-sm text-slate-500 leading-relaxed font-medium">
                                            {order.address.address_line1}<br />
                                            {order.address.address_line2 && `${order.address.address_line2}, `}
                                            {order.address.city}, {order.address.state} - {order.address.postal_code}
                                        </p>
                                        <div className="mt-4 flex items-center gap-3 text-xs font-bold text-indigo-600 uppercase tracking-wider">
                                            <div className="h-1.5 w-1.5 rounded-full bg-indigo-600" />
                                            Shipment Pending
                                        </div>
                                    </div>
                                ) : (
                                    <p className="text-slate-400 italic text-sm">No delivery address specified.</p>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Right Side: Financials/Status Admin */}
                    <div className="space-y-6">
                        {/* Financial Card */}
                        <div className="bg-slate-900 rounded-[2rem] p-8 text-white relative overflow-hidden shadow-xl shadow-slate-200">
                            <h3 className="text-xs font-black uppercase tracking-[0.2em] text-slate-400 mb-8 flex items-center gap-2">
                                <ReceiptText className="w-4 h-4 text-indigo-400" />
                                Financial Summary
                            </h3>
                            <div className="space-y-5 relative z-10">
                                <div className="flex justify-between items-center text-sm">
                                    <span className="text-slate-400">Monthly Rent</span>
                                    <span className="font-bold">{formatCurrency(order.monthly_price * order.units)}</span>
                                </div>
                                <div className="flex justify-between items-center text-sm">
                                    <span className="text-slate-400">Security Deposit</span>
                                    <span className="font-bold">{formatCurrency(order.security_deposit * order.units)}</span>
                                </div>
                                <div className="flex justify-between items-center text-sm">
                                    <span className="text-slate-400">Delivery Fee</span>
                                    <span className="text-emerald-400 font-bold uppercase text-[10px]">Free</span>
                                </div>

                                {order.charges && order.charges.length > 0 && (
                                    <div className="pt-4 space-y-3 border-t border-white/10">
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
                                                <span className="font-bold text-slate-200">{formatCurrency(charge.amount)}</span>
                                            </div>
                                        ))}
                                    </div>
                                )}
                                <Separator className="bg-white/10" />
                                <div>
                                    <p className="text-[10px] font-black uppercase tracking-widest text-indigo-400 mb-1">Total Amount Received</p>
                                    <p className="text-4xl font-black tracking-tighter mb-4">{formatCurrency(order.total_amount)}</p>
                                    <Badge className="bg-white/10 text-white rounded-md border-transparent text-[10px] font-black uppercase tracking-widest px-3">
                                        VIA {order.payment_mode}
                                    </Badge>
                                </div>
                            </div>
                            {/* Visual garnish */}
                            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-indigo-500/10 rounded-full blur-3xl"></div>
                        </div>

                        {/* Admin Notes/Internal */}
                        <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-slate-100">
                            <h3 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-6 flex items-center gap-2">
                                <Info className="w-4 h-4 text-amber-500" />
                                Internal Details
                            </h3>
                            <div className="space-y-4">
                                <div className="flex justify-between items-center">
                                    <span className="text-xs font-bold text-slate-400 uppercase">Order Type</span>
                                    <span className="text-sm font-black text-slate-700 capitalize">{order.payment_type || 'Standard'}</span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-xs font-bold text-slate-400 uppercase">Auto-Renew</span>
                                    <Badge variant="outline" className="text-emerald-600 bg-emerald-50 border-emerald-100">Enabled</Badge>
                                </div>
                                <Separator className="bg-slate-50" />
                                <Button variant="ghost" className="w-full justify-start text-xs font-bold text-rose-600 hover:text-rose-700 hover:bg-rose-50 rounded-xl">
                                    Force Cancel Order
                                </Button>
                                <Button variant="ghost" className="w-full justify-start text-xs font-bold text-slate-600 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl">
                                    View Activity Logs
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Terms & Policies for Admin View */}
                <div className="mt-8 bg-white rounded-[2rem] p-10 shadow-sm border border-slate-100">
                    <div className="flex items-center gap-4 mb-8">
                        <div className="bg-slate-100 p-3.5 rounded-[1.25rem] text-slate-600">
                            <ShieldAlert className="w-6 h-6" />
                        </div>
                        <div>
                            <h3 className="text-2xl font-[900] text-slate-900 leading-tight">Terms & Policies</h3>
                            <p className="text-slate-400 font-bold text-xs uppercase tracking-widest mt-1">Order Compliance & Legal Points</p>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                        <div className="space-y-6">
                            <h4 className="text-xs font-black uppercase tracking-widest text-indigo-600 bg-indigo-50 px-3 py-1.5 rounded-lg inline-block">Rental Terms</h4>
                            <div className="space-y-4">
                                {[
                                    'Minimum commitment period is 3 months from installation.',
                                    'Equipment for personal/office use only; no sub-letting allowed.',
                                    'Security deposit returned within 5 days post-inspection.',
                                    'Maintenance and support included during rental period.'
                                ].map((point, i) => (
                                    <div key={i} className="flex items-start gap-3">
                                        <div className="mt-1 bg-emerald-100 text-emerald-600 p-0.5 rounded-full">
                                            <CheckCircle2 className="w-3 h-3" strokeWidth={3} />
                                        </div>
                                        <p className="text-sm text-slate-600 font-medium leading-relaxed">{point}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="space-y-6">
                            <h4 className="text-xs font-black uppercase tracking-widest text-rose-600 bg-rose-50 px-3 py-1.5 rounded-lg inline-block">Cancellation & Returns</h4>
                            <div className="space-y-4">
                                {[
                                    'Full refund if cancelled 48 hours before installation.',
                                    '50% deduction if cancelled within 24 hours of installation.',
                                    'Early termination results in deposit forfeiture.',
                                    'Installation and cabling charges are non-refundable after service.'
                                ].map((point, i) => (
                                    <div key={i} className="flex items-start gap-3">
                                        <div className="mt-1 bg-emerald-100 text-emerald-600 p-0.5 rounded-full">
                                            <CheckCircle2 className="w-3 h-3" strokeWidth={3} />
                                        </div>
                                        <p className="text-sm text-slate-600 font-medium leading-relaxed">{point}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div id="admin-print-receipt" className="hidden print:block bg-white p-0 text-slate-900 font-sans text-[10pt] leading-tight max-w-4xl mx-auto">
                {/* Branded Header matched to image with Logo */}
                <div className="border-b-4 border-slate-900 pb-4 mb-6 flex justify-between items-center">
                    <div className="flex items-center gap-4">
                        <img src="/images/logo.png" className="w-16 h-16 object-contain" alt="Rentnest Logo" />
                        <div>
                            <h1 className="text-4xl font-[900] tracking-tight uppercase text-slate-900 leading-none"></h1>
                            <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.1em] mt-1.5 font-sans">
                                Lifestyle Technologies <span className="mx-1">•</span> Rental Receipt
                            </p>
                        </div>
                    </div>
                    <div className="text-right">
                        <p className="text-base font-black text-slate-900 leading-none mb-1">Invoice No: #{order.order_no}</p>
                        <p className="text-[10px] font-bold text-slate-600 tracking-tight">
                            Date: {new Date(order.created_at).toLocaleString('en-US', {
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

                <div className="grid grid-cols-2 gap-8 mb-6">
                    <div>
                        <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2 underline decoration-slate-200 underline-offset-4">Customer Details</h4>
                        <p className="text-sm font-black text-slate-900">{order.address?.full_name || order.user?.name}</p>
                        <p className="text-[11px] font-medium text-slate-600 mt-1">
                            {order.address?.address_line1}<br />
                            {order.address?.address_line2 && `${order.address.address_line2}, `}
                            {order.address?.city}, {order.address?.state} - {order.address?.postal_code}
                        </p>
                        <p className="text-[11px] font-bold text-slate-900 mt-1">Ph: {order.address?.phone || order.user?.phone}</p>
                    </div>
                    <div>
                        <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2 underline decoration-slate-200 underline-offset-4">Order Summary</h4>
                        <div className="space-y-1">
                            <p className="text-[11px] flex justify-between"><span className="text-slate-500">Rental Type:</span> <span className="font-bold text-slate-900">{order.package?.variant?.name}</span></p>
                            <p className="text-[11px] flex justify-between"><span className="text-slate-500">Tenure:</span> <span className="font-bold text-slate-900">{order.package?.duration_months} Months</span></p>
                            <p className="text-[11px] flex justify-between"><span className="text-slate-500">Payment Mode:</span> <span className="font-bold text-slate-900 uppercase tracking-wider">{order.payment_mode}</span></p>
                            <p className="text-[11px] flex justify-between"><span className="text-slate-500">Status:</span> <span className="font-bold text-slate-900 uppercase tracking-wider">{order.status}</span></p>
                        </div>
                    </div>
                </div>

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
                                    <p className="text-[11px] font-black text-slate-900">{order.package?.variant?.rental_product?.name}</p>
                                    <p className="text-[9px] text-slate-500 font-bold uppercase mt-0.5">{order.package?.variant?.name}</p>
                                </td>
                                <td className="py-3 px-3 text-center align-top font-black text-sm">{order.units}</td>
                                <td className="py-3 px-3 align-top">
                                    <div className="space-y-1">
                                        {order.assignments?.map((assign, i) => (
                                            <p key={i} className="text-[10px] font-mono font-bold text-slate-700">
                                                {assign.unit?.brand} • {assign.unit?.serial_number}
                                            </p>
                                        ))}
                                    </div>
                                </td>
                                <td className="py-3 px-3 text-right align-top font-black text-[9px] text-indigo-600 uppercase italic">
                                    {order.assignments?.map((assign, i) => (
                                        <p key={i} className="text-[10px] font-mono font-bold text-slate-700">
                                            {assign.unit?.condition}
                                        </p>
                                    ))}
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>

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

                        {/* Admin Print Payment Schedule */}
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
                                    {order.payments?.map((p, i) => (
                                        <tr key={i} className="border-b border-slate-50">
                                            <td className="py-1 font-bold">{p.type === 'booking' ? 'Booking' : `Month ${p.month_number}`}</td>
                                            <td className="py-1">{p.status === 'paid' ? p.paid_at : p.due_date}</td>
                                            <td className="py-1 text-right font-bold">{formatCurrency(p.amount)}</td>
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

                <div className="grid grid-cols-2 gap-24 mt-16 text-center">
                    <div className="space-y-2">
                        <div className="border-t border-slate-400 pt-2">
                            <p className="text-[10px] font-black uppercase tracking-widest leading-none">Customer Signature</p>
                            <p className="text-[9px] font-bold text-slate-400 mt-1 uppercase tracking-tighter">({order.address?.full_name || order.user?.name})</p>
                        </div>
                    </div>
                    <div className="space-y-2">
                        <div className="border-t border-slate-400 pt-2 relative">
                            <div className="absolute -top-10 left-1/2 -translate-x-1/2 opacity-10 pointer-events-none">
                                <p className="text-xl font-black text-rose-600 border-2 border-rose-600 px-3 py-1 rotate-[-12deg] tracking-widest uppercase">Rentnest</p>
                            </div>
                            <p className="text-[10px] font-black uppercase tracking-widest leading-none">Authorized Signatory</p>
                            <p className="text-[9px] font-bold text-slate-400 mt-1 uppercase tracking-tighter">(Admin Panel Certified Copy)</p>
                        </div>
                    </div>
                </div>

                <div className="mt-16 text-center">
                    <p className="text-[8px] font-black text-slate-400 uppercase tracking-[0.5em]">Digitally Verified • Issued by Rentnest Lifestyle Technologies</p>
                </div>
            </div>
            <ConfirmAction
                open={confirmConfig.open}
                onOpenChange={(open) => setConfirmConfig(prev => ({ ...prev, open }))}
                onConfirm={confirmConfig.onConfirm}
                title={confirmConfig.title}
                description={confirmConfig.description}
                confirmText={confirmConfig.confirmText}
            />

            <Modal show={showInstallationModal} onClose={() => setShowInstallationModal(false)} maxWidth="md">
                <div className="p-8">
                    <div className="mb-6">
                        <h2 className="text-2xl font-black text-slate-900 mb-2">Approve Order</h2>
                        <p className="text-sm font-medium text-slate-500 leading-relaxed">
                            Please select the scheduled installation date. This will approve the order and generate the billing schedule starting from this date.
                        </p>
                    </div>

                    <div className="space-y-6">
                        <div className="space-y-2">
                            <Label htmlFor="install_date" className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                                Scheduled Installation Date
                            </Label>
                            <Input
                                id="install_date"
                                type="date"
                                value={installationDate}
                                onChange={(e) => setInstallationDate(e.target.value)}
                                className="h-12 rounded-xl border-slate-200 focus:border-indigo-500 focus:ring-indigo-500 font-bold"
                            />
                        </div>

                        <div className="bg-emerald-50 p-5 rounded-2xl border border-emerald-100 flex gap-4">
                            <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0" />
                            <p className="text-xs text-emerald-900 leading-relaxed font-bold">
                                Approving this order will lock in the rental tenure and create the future payment milestones.
                            </p>
                        </div>

                        <div className="flex gap-3 pt-2">
                            <Button
                                variant="outline"
                                onClick={() => setShowInstallationModal(false)}
                                className="flex-1 h-12 rounded-xl border-slate-200 font-bold"
                            >
                                Cancel
                            </Button>
                            <Button
                                onClick={confirmApproval}
                                className="flex-1 h-12 rounded-xl bg-emerald-600 hover:bg-emerald-700 shadow-lg shadow-emerald-100 font-black text-white"
                            >
                                Confirm & Approve
                            </Button>
                        </div>
                    </div>
                </div>
            </Modal>

            <style dangerouslySetInnerHTML={{
                __html: `
                @media print {
                    nav, footer, header, aside, .main-header, .print\\:hidden, #admin-web-view, [data-sidebar], [data-sidebar-inset] { 
                        display: none !important; 
                        visibility: hidden !important; 
                        height: 0 !important;
                        overflow: hidden !important;
                    }
                    html, body {
                        background: white !important;
                        margin: 0 !important;
                        padding: 0 !important;
                        height: auto !important;
                        min-height: 0 !important;
                        overflow: visible !important;
                    }
                    #admin-print-receipt {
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
                    .bg-slate-50 { background: #f8fafc !important; -webkit-print-color-adjust: exact; }
                    .bg-slate-900 { background: #0f172a !important; -webkit-print-color-adjust: exact; color: white !important; }
                    .text-emerald-600 { color: #059669 !important; }
                    .text-indigo-600 { color: #4f46e5 !important; }
                    div, table, tr { page-break-inside: avoid; }
                }
            ` }} />
        </AdminLayout>
    );
}
