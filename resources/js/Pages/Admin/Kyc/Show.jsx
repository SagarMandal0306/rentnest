import React, { useState } from "react";
import AdminLayout from "@/Layouts/AdminLayout";
import { Head, Link, router, useForm } from "@inertiajs/react";
import { Button } from "@/Components/ui/button";
import { Badge } from "@/Components/ui/badge";
import {
    CheckCircle2,
    XCircle,
    Clock,
    AlertCircle,
    ChevronLeft,
    FileText,
    User as UserIcon,
    Download,
    Eye,
    Info,
    ShieldCheck
} from "lucide-react";
import ConfirmAction from "@/Components/ConfirmAction";
import { Textarea } from "@/Components/ui/textarea";

export default function Show({ kyc }) {
    console.log(kyc)
    const [confirmConfig, setConfirmConfig] = useState({
        open: false,
        title: "",
        description: "",
        onConfirm: () => { },
        variant: "default",
        confirmText: "Confirm"
    });

    const { data, setData, patch, processing, errors } = useForm({
        status: kyc.status,
        rejection_reason: kyc.rejection_reason || "",
    });

    const getStatusConfig = (status) => {
        const configs = {
            pending: { label: 'Pending Review', icon: Clock, className: "bg-amber-50 text-amber-700 border-amber-100", iconBg: "bg-amber-100" },
            under_review: { label: 'Under Review', icon: AlertCircle, className: "bg-blue-50 text-blue-700 border-blue-100", iconBg: "bg-blue-100" },
            approved: { label: 'Approved', icon: CheckCircle2, className: "bg-emerald-50 text-emerald-700 border-emerald-100", iconBg: "bg-emerald-100" },
            rejected: { label: 'Rejected', icon: XCircle, className: "bg-rose-50 text-rose-700 border-rose-100", iconBg: "bg-rose-100" },
        };
        return configs[status] || configs.pending;
    };

    const statusConfig = getStatusConfig(kyc.status);
    const StatusIcon = statusConfig.icon;

    const handleUpdateStatus = (newStatus) => {
        if (newStatus === 'rejected' && !data.rejection_reason) {
            alert('Please provide a rejection reason.');
            return;
        }

        setConfirmConfig({
            open: true,
            title: `Update KYC Status to ${newStatus}?`,
            description: `Are you sure you want to mark this KYC as ${newStatus}? This will notify the user.`,
            confirmText: "Update Status",
            variant: newStatus === 'rejected' ? "destructive" : "default",
            onConfirm: () => {
                router.patch(route('admin.kyc.update_status', kyc.id), {
                    status: newStatus,
                    rejection_reason: data.rejection_reason
                });
            }
        });
    };

    const DocumentCard = ({ doc }) => (
        <div className="bg-white rounded-2xl border border-slate-100 p-4 shadow-sm hover:shadow-md transition-all group">
            <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center transition-colors group-hover:bg-indigo-600 group-hover:text-white">
                    <FileText className="w-6 h-6" />
                </div>
                <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Link
                        href={route('admin.kyc.document.show', doc.id)}
                        className="p-2 rounded-lg bg-slate-50 text-slate-600 hover:bg-slate-100"
                        title="View Full Resolution"
                    >
                        <Eye className="w-4 h-4" />
                    </Link>
                    <a
                        href={doc.image_url}
                        download
                        className="p-2 rounded-lg bg-indigo-50 text-indigo-600 hover:bg-indigo-100"
                        title="Download File"
                    >
                        <Download className="w-4 h-4" />
                    </a>
                </div>
            </div>

            <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1 leading-none">
                {doc.document_type.replace('_', ' ')}
            </h4>
            <div className="flex items-center gap-1.5 min-w-0">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
                <p className="text-xs font-bold text-slate-700 truncate">
                    {doc.file_name || 'Uploaded File'}
                </p>
            </div>

            <Link
                href={route('admin.kyc.document.show', doc.id)}
                className="mt-4 aspect-[4/3] rounded-xl bg-slate-50 border border-slate-100 overflow-hidden relative group/img block"
            >
                <img
                    src={doc.image_url}
                    alt={doc.document_type}
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-slate-900/0 group-hover/img:bg-slate-900/40 transition-all flex items-center justify-center pointer-events-none">
                    <Eye className="w-8 h-8 text-white opacity-0 group-hover/img:opacity-100 transition-all scale-75 group-hover/img:scale-100" />
                </div>
            </Link>
        </div>
    );

    return (
        <AdminLayout>
            <Head title={`KYC Review - ${kyc.user?.name}`} />

            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
                <div className="flex items-center gap-6">
                    <Link
                        href={route('admin.kyc.index')}
                        className="w-12 h-12 rounded-2xl border border-slate-100 flex items-center justify-center text-slate-500 hover:bg-white hover:shadow-sm transition-all"
                    >
                        <ChevronLeft className="w-6 h-6" />
                    </Link>
                    <div>
                        <div className="flex items-center gap-3 mb-1">
                            <h1 className="text-2xl font-black font-display tracking-tight text-slate-900">
                                KYC Review
                            </h1>
                            <Badge variant="outline" className={`rounded-lg px-2.5 py-1 flex items-center gap-1.5 font-bold uppercase tracking-wider text-[10px] ${statusConfig.className}`}>
                                <StatusIcon className="w-3.5 h-3.5" />
                                {statusConfig.label}
                            </Badge>
                        </div>
                        <p className="text-slate-500 text-sm">Reviewing documents for <strong>{kyc.user?.name}</strong></p>
                    </div>
                </div>

                <div className="flex items-center gap-3">
                    {kyc.status !== 'approved' && (
                        <Button
                            onClick={() => handleUpdateStatus('approved')}
                            className="bg-emerald-600 hover:bg-emerald-700 text-white rounded-2xl h-12 px-6 shadow-xl shadow-emerald-100 font-bold gap-2"
                        >
                            <CheckCircle2 className="w-5 h-5" />
                            Approve Identity
                        </Button>
                    )}
                    {kyc.status !== 'rejected' && (
                        <Button
                            onClick={() => handleUpdateStatus('rejected')}
                            className="bg-rose-600 hover:bg-rose-700 text-white rounded-2xl h-12 px-6 shadow-xl shadow-rose-100 font-bold gap-2"
                        >
                            <XCircle className="w-5 h-5" />
                            Reject Submission
                        </Button>
                    )}
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left Column: Documents Review */}
                <div className="lg:col-span-2 space-y-8">
                    <div className="bg-white rounded-[2.5rem] p-8 border border-slate-100 shadow-sm">
                        <div className="flex items-center justify-between mb-8">
                            <h2 className="text-lg font-black font-display tracking-tight text-slate-900 flex items-center gap-3">
                                <FileText className="w-6 h-6 text-indigo-600" />
                                Submitted Documents
                            </h2>
                            <Badge className="bg-slate-100 text-slate-600 border-none rounded-lg px-3 py-1">
                                {kyc.documents?.length || 0} Files Total
                            </Badge>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {kyc.documents?.map((doc) => (
                                <DocumentCard key={doc.id} doc={doc} />
                            ))}
                        </div>

                        {(!kyc.documents || kyc.documents.length === 0) && (
                            <div className="flex flex-col items-center justify-center py-20 text-slate-400 bg-slate-50 rounded-[2rem] border-2 border-dashed border-slate-100">
                                <FileText className="w-12 h-12 mb-4 opacity-20" />
                                <p className="font-bold">No documents uploaded yet</p>
                            </div>
                        )}
                    </div>
                </div>

                {/* Right Column: User Info & Actions */}
                <div className="space-y-8">
                    {/* User Details */}
                    <div className="bg-slate-900 rounded-[2.5rem] p-8 text-white shadow-xl shadow-slate-200">
                        <h2 className="text-lg font-black font-display tracking-tight mb-6 flex items-center gap-3 text-white/90">
                            <UserIcon className="w-6 h-6 text-indigo-400" />
                            User Information
                        </h2>

                        <div className="space-y-6">
                            <div className="flex items-center gap-4">
                                <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center text-2xl font-black">
                                    {kyc.user?.name[0].toUpperCase()}
                                </div>
                                <div>
                                    <h3 className="font-black text-lg leading-tight">{kyc.user?.name}</h3>
                                    <p className="text-white/60 text-sm font-medium">{kyc.user?.email}</p>
                                </div>
                            </div>

                            <div className="pt-6 border-t border-white/10 space-y-4">
                                <div>
                                    <p className="text-[10px] font-black uppercase tracking-widest text-white/40 mb-1">Phone Number</p>
                                    <p className="text-sm font-bold font-mono">{kyc.user?.phone || 'N/A'}</p>
                                </div>
                                <div>
                                    <p className="text-[10px] font-black uppercase tracking-widest text-white/40 mb-1">Submission Date</p>
                                    <p className="text-sm font-bold">
                                        {new Date(kyc.created_at).toLocaleDateString('en-IN', {
                                            day: 'numeric',
                                            month: 'long',
                                            year: 'numeric'
                                        })}
                                    </p>
                                </div>
                            </div>

                            {kyc.status === 'approved' && (
                                <div className="p-4 bg-emerald-500/10 rounded-2xl border border-emerald-500/20 flex items-center gap-3">
                                    <ShieldCheck className="w-5 h-5 text-emerald-400" />
                                    <p className="text-xs font-bold text-emerald-400">Profile Verified at {new Date(kyc.verified_at).toLocaleDateString()}</p>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Review Process Card */}
                    <div className="bg-white rounded-[2.5rem] p-8 border border-slate-100 shadow-sm">
                        <h2 className="text-lg font-black font-display tracking-tight text-slate-900 mb-6 flex items-center gap-3">
                            <Info className="w-6 h-6 text-indigo-600" />
                            Review Notes
                        </h2>

                        <div className="space-y-6">
                            <div className="space-y-2">
                                <label className="text-[10px] font-black uppercase tracking-widest text-slate-500">
                                    Rejection Reason (Required for rejection)
                                </label>
                                <Textarea
                                    placeholder="Enter details about why the KYC was rejected..."
                                    className="rounded-2xl border-slate-100 bg-slate-50 min-h-[120px] focus:ring-indigo-600"
                                    value={data.rejection_reason}
                                    onChange={e => setData('rejection_reason', e.target.value)}
                                    disabled={kyc.status !== 'approved'}
                                />
                                {errors.rejection_reason && <p className="text-xs text-rose-500 font-bold">{errors.rejection_reason}</p>}
                            </div>

                            <div className="p-4 bg-blue-50 rounded-2xl border border-blue-100 flex items-start gap-3">
                                <Info className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                                <p className="text-xs font-medium text-blue-700 leading-relaxed">
                                    Approving this KYC will grant the user full access to premium rental features.
                                    Rejection will require the user to re-upload documents.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <ConfirmAction
                open={confirmConfig.open}
                onOpenChange={(open) => setConfirmConfig(prev => ({ ...prev, open }))}
                title={confirmConfig.title}
                description={confirmConfig.description}
                confirmText={confirmConfig.confirmText}
                variant={confirmConfig.variant}
                onConfirm={confirmConfig.onConfirm}
            />
        </AdminLayout>
    );
}
