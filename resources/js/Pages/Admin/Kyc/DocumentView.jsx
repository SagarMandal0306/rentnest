import React, { useState } from "react";
import AdminLayout from "@/Layouts/AdminLayout";
import { Head, Link } from "@inertiajs/react";
import { Button } from "@/Components/ui/button";
import { Badge } from "@/Components/ui/badge";
import {
    ChevronLeft,
    Download,
    RotateCw,
    ZoomIn,
    ZoomOut,
    Maximize2,
    FileText,
    User as UserIcon,
    ShieldCheck,
    AlertCircle,
    CheckCircle2,
    Clock
} from "lucide-react";

export default function DocumentView({ document: doc }) {
    const [zoom, setZoom] = useState(1);
    const [rotation, setRotation] = useState(0);
    const user = doc.user_kyc.user;
    const kyc = doc.user_kyc;

    const handleRotate = () => setRotation((prev) => (prev + 90) % 360);
    const handleZoomIn = () => setZoom((prev) => Math.min(prev + 0.2, 3));
    const handleZoomOut = () => setZoom((prev) => Math.max(prev - 0.2, 0.5));
    const handleReset = () => {
        setZoom(1);
        setRotation(0);
    };

    const getStatusBadge = (status) => {
        const configs = {
            pending: { label: 'Pending Review', icon: Clock, className: "bg-amber-50 text-amber-700 border-amber-100" },
            under_review: { label: 'Under Review', icon: AlertCircle, className: "bg-blue-50 text-blue-700 border-blue-100" },
            approved: { label: 'Approved', icon: CheckCircle2, className: "bg-emerald-50 text-emerald-700 border-emerald-100" },
            rejected: { label: 'Rejected', icon: XCircle, className: "bg-rose-50 text-rose-700 border-rose-100" },
        };
        const config = configs[status] || configs.pending;
        const Icon = config.icon;
        return (
            <Badge variant="outline" className={`rounded-lg px-2.5 py-1 flex items-center gap-1.5 font-bold uppercase tracking-wider text-[10px] ${config.className}`}>
                <Icon className="w-3.5 h-3.5" />
                {config.label}
            </Badge>
        );
    };

    return (
        <AdminLayout>
            <Head title={`View ${doc.document_type} - ${user.name}`} />

            <div className="flex flex-col h-[calc(100vh-140px)]">
                {/* Top Bar */}
                <div className="flex items-center justify-between mb-6 shrink-0">
                    <div className="flex items-center gap-6">
                        <Link
                            href={route('admin.kyc.show', kyc.id)}
                            className="w-10 h-10 rounded-xl border border-slate-100 flex items-center justify-center text-slate-500 hover:bg-white hover:shadow-sm transition-all"
                        >
                            <ChevronLeft className="w-6 h-6" />
                        </Link>
                        <div>
                            <div className="flex items-center gap-3">
                                <h1 className="text-xl font-black font-display tracking-tight text-slate-900 capitalize">
                                    {doc.document_type.replace('_', ' ')}
                                </h1>
                                {getStatusBadge(kyc.status)}
                            </div>
                            <p className="text-slate-500 text-xs mt-0.5">
                                Identity Verification for <strong>{user.name}</strong>
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-2 bg-white p-1 rounded-2xl border border-slate-100 shadow-sm">
                        <Button variant="ghost" size="icon" onClick={handleZoomOut} className="rounded-xl h-9 w-9">
                            <ZoomOut className="w-4 h-4" />
                        </Button>
                        <div className="px-2 text-[10px] font-black w-12 text-center text-slate-400 uppercase tracking-widest">
                            {Math.round(zoom * 100)}%
                        </div>
                        <Button variant="ghost" size="icon" onClick={handleZoomIn} className="rounded-xl h-9 w-9">
                            <ZoomIn className="w-4 h-4" />
                        </Button>
                        <div className="w-px h-4 bg-slate-100 mx-1" />
                        <Button variant="ghost" size="icon" onClick={handleRotate} className="rounded-xl h-9 w-9">
                            <RotateCw className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="icon" onClick={handleReset} className="rounded-xl h-9 w-9">
                            <Maximize2 className="w-4 h-4" />
                        </Button>
                        <div className="w-px h-4 bg-slate-100 mx-1" />
                        <Button asChild variant="ghost" size="icon" className="rounded-xl h-9 w-9 text-indigo-600 hover:bg-indigo-50">
                            <a href={doc.image_url} download>
                                <Download className="w-4 h-4" />
                            </a>
                        </Button>
                    </div>
                </div>

                <div className="flex flex-1 gap-6 overflow-hidden">
                    {/* Main Viewer */}
                    <div className="flex-1 bg-slate-100 rounded-[2.5rem] border border-slate-200 overflow-hidden relative flex items-center justify-center">
                        <div
                            className="transition-all duration-200 ease-out shadow-2xl"
                            style={{
                                transform: `scale(${zoom}) rotate(${rotation}deg)`,
                                maxHeight: '90%',
                                maxWidth: '90%'
                            }}
                        >
                            <img
                                src={doc.image_url}
                                alt={doc.document_type}
                                className="rounded-lg object-contain bg-white"
                            />
                        </div>

                        {/* Helper info */}
                        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 px-4 py-2 bg-slate-900/80 backdrop-blur-md rounded-full border border-white/10 text-white flex items-center gap-3">
                            <div className="flex items-center gap-2">
                                <FileText className="w-4 h-4 text-indigo-400" />
                                <span className="text-[10px] font-bold uppercase tracking-widest opacity-80">{doc.file_name}</span>
                            </div>
                            <div className="w-px h-3 bg-white/20" />
                            <div className="text-[10px] font-bold uppercase tracking-widest opacity-60">MIME: {doc.mime_type}</div>
                        </div>
                    </div>

                    {/* Sidebar Context */}
                    <div className="w-80 flex flex-col gap-6 overflow-y-auto pr-2">
                        {/* User Card */}
                        <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm shrink-0">
                            <h2 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-4 flex items-center gap-2">
                                <UserIcon className="w-4 h-4" />
                                User Context
                            </h2>
                            <div className="flex items-center gap-4 mb-6">
                                <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-black text-xl">
                                    {user.name[0]}
                                </div>
                                <div className="min-w-0">
                                    <h3 className="font-bold text-slate-900 truncate">{user.name}</h3>
                                    <p className="text-xs text-slate-500 truncate">{user.email}</p>
                                </div>
                            </div>
                            <div className="space-y-4">
                                <div>
                                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">Phone</p>
                                    <p className="text-sm font-bold">{user.phone || 'N/A'}</p>
                                </div>
                                <div>
                                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">Submitted</p>
                                    <p className="text-sm font-bold">{new Date(doc.created_at).toLocaleDateString()}</p>
                                </div>
                            </div>
                        </div>

                        {/* KYC Info */}
                        <div className="bg-slate-900 rounded-3xl p-6 text-white shadow-xl shadow-slate-200 shrink-0">
                            <h2 className="text-xs font-black uppercase tracking-widest text-white/40 mb-4 flex items-center gap-2">
                                <ShieldCheck className="w-4 h-4 text-indigo-400" />
                                Verification Status
                            </h2>
                            <div className="space-y-4">
                                <div>
                                    <p className="text-[10px] font-black uppercase tracking-widest text-white/40 mb-1">Overall Status</p>
                                    <p className="text-sm font-bold capitalize">{kyc.status.replace('_', ' ')}</p>
                                </div>
                                {kyc.rejection_reason && (
                                    <div className="pt-4 border-t border-white/10">
                                        <p className="text-[10px] font-black uppercase tracking-widest text-rose-400 mb-1 flex items-center gap-1.5">
                                            <AlertCircle className="w-3 h-3" />
                                            Rejection Reason
                                        </p>
                                        <p className="text-xs text-white/80 leading-relaxed font-medium">
                                            {kyc.rejection_reason}
                                        </p>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Tips Card */}
                        <div className="bg-indigo-50 rounded-3xl p-6 border border-indigo-100 shrink-0">
                            <h2 className="text-xs font-black uppercase tracking-widest text-indigo-900/40 mb-3">Verification Tips</h2>
                            <ul className="space-y-2">
                                <li className="text-[10px] font-bold text-indigo-900/70 flex items-start gap-2">
                                    <div className="w-1 h-1 rounded-full bg-indigo-400 mt-1 shrink-0" />
                                    Check for blurriness or glare on IDs.
                                </li>
                                <li className="text-[10px] font-bold text-indigo-900/70 flex items-start gap-2">
                                    <div className="w-1 h-1 rounded-full bg-indigo-400 mt-1 shrink-0" />
                                    Ensure name matches user profile.
                                </li>
                                <li className="text-[10px] font-bold text-indigo-900/70 flex items-start gap-2">
                                    <div className="w-1 h-1 rounded-full bg-indigo-400 mt-1 shrink-0" />
                                    Document should be valid (not expired).
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
}

// Missing XCircle in imports for getStatusBadge, adding it
const XCircle = ({ className }) => {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
            <circle cx="12" cy="12" r="10" />
            <path d="m15 9-6 6" />
            <path d="m9 9 6 6" />
        </svg>
    );
};
