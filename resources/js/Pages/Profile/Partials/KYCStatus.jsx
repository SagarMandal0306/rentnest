import React, { useCallback } from 'react';
import { useForm } from '@inertiajs/react';
import {
    CloudUpload,
    CheckCircle2,
    AlertCircle,
    FileText,
    ShieldCheck,
    Clock,
    XCircle,
    Info
} from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from "@/Components/ui/alert";
import { Button } from "@/Components/ui/button";
import { Progress } from "@/Components/ui/progress";

export default function KYCStatus({ user }) {
    const kyc = user.kyc;
    const { data, setData, post, processing, errors, progress } = useForm({
        aadhaar_front: null,
        aadhaar_back: null,
        pan_card: null,
        passport_photo: null,
        address_proof: null,
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('profile.kyc.store'), {
            forceFormData: true,
            onSuccess: () => {
                // Handle success if needed
            },
        });
    };

    const getStatusHeader = () => {
        if (!kyc) return {
            title: "Identity Verification",
            desc: "Upload your documents to verify your identity.",
            icon: ShieldCheck,
            color: "text-indigo-600",
            bg: "bg-indigo-50"
        };

        const statusMap = {
            pending: {
                title: "KYC Under Review",
                desc: "We are currently reviewing your documents. This usually takes 24-48 hours.",
                icon: Clock,
                color: "text-amber-600",
                bg: "bg-amber-50"
            },
            approved: {
                title: "Verified Profile",
                desc: "Your identity has been successfully verified. You're all set!",
                icon: CheckCircle2,
                color: "text-emerald-600",
                bg: "bg-emerald-50"
            },
            rejected: {
                title: "KYC Rejected",
                desc: kyc.rejection_reason || "Some documents were invalid. Please re-upload correct documents.",
                icon: XCircle,
                color: "text-rose-600",
                bg: "bg-rose-50"
            },
            under_review: {
                title: "Documents Under Review",
                desc: "An administrator is currently checking your submission.",
                icon: Clock,
                color: "text-blue-600",
                bg: "bg-blue-50"
            }
        };

        return statusMap[kyc.status] || statusMap.pending;
    };

    const header = getStatusHeader();

    const FileInput = ({ id, label, required = false }) => (
        <div className="space-y-2">
            <label className="text-xs font-black uppercase tracking-widest text-slate-500 flex items-center gap-2">
                {label}
                {required && <span className="text-rose-500">*</span>}
            </label>
            <div className={`relative group transition-all ${processing || (kyc?.is_locked) ? 'opacity-50 cursor-not-allowed' : ''}`}>
                <input
                    type="file"
                    id={id}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10 disabled:cursor-not-allowed"
                    onChange={e => setData(id, e.target.files[0])}
                    disabled={processing || (kyc?.is_locked)}
                    accept=".jpg,.jpeg,.png,.pdf"
                />
                <div className={`p-4 rounded-xl border-2 border-dashed transition-all flex items-center justify-between gap-4 ${errors[id] ? 'border-rose-200 bg-rose-50/30' :
                    data[id] ? 'border-indigo-200 bg-indigo-50/30' :
                        'border-slate-100 bg-slate-50/50 hover:border-slate-200'
                    }`}>
                    <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${errors[id] ? 'bg-rose-100 text-rose-600' :
                            data[id] ? 'bg-indigo-100 text-indigo-600' :
                                'bg-white text-slate-400'
                            }`}>
                            {data[id] ? <FileText className="w-5 h-5" /> : <CloudUpload className="w-5 h-5" />}
                        </div>
                        <div>
                            <p className={`text-xs font-bold truncate max-w-[150px] ${data[id] ? 'text-indigo-900' : 'text-slate-400'}`}>
                                {data[id] ? data[id].name : `Upload ${label}`}
                            </p>
                            <p className="text-[10px] text-slate-400">JPG, PNG or PDF (Max 5MB)</p>
                        </div>
                    </div>
                </div>
            </div>
            {errors[id] && <p className="text-[10px] font-bold text-rose-500 mt-1">{errors[id]}</p>}
        </div>
    );

    return (
        <div className="space-y-8">
            {/* Status Card */}
            <div className={`p-6 rounded-[2rem] border flex items-start gap-4 transition-all ${header.bg} ${header.color.replace('text', 'border')}/20`}>
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${header.color.replace('text', 'bg')}/10 shadow-sm`}>
                    <header.icon className="w-6 h-6" />
                </div>
                <div className="flex-1">
                    <h3 className={`text-xl font-black font-display tracking-tight leading-none mb-2 ${header.color.replace('text-600', 'text-slate-900')}`}>
                        {header.title}
                    </h3>
                    <p className="text-sm font-medium opacity-80 leading-relaxed text-slate-600">
                        {header.desc}
                    </p>
                </div>
            </div>

            {(!kyc || kyc.status === 'rejected') && (
                <form onSubmit={submit} className="bg-white rounded-[2rem] p-8 shadow-sm border border-slate-100 space-y-8">
                    <div className="flex items-center gap-3 text-slate-400">
                        <div className="h-px flex-1 bg-slate-50" />
                        <span className="text-[10px] font-black uppercase tracking-[0.2em]">Upload Documents</span>
                        <div className="h-px flex-1 bg-slate-50" />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
                        <FileInput id="aadhaar_front" label="Aadhaar Card Front" required />
                        <FileInput id="aadhaar_back" label="Aadhaar Card Back" required />
                        <FileInput id="pan_card" label="PAN Card" />
                        <FileInput id="passport_photo" label="Passport Size Photo" />
                        <FileInput id="address_proof" label="Address Proof (Bill/Statement)" />
                    </div>

                    {progress && (
                        <div className="space-y-2">
                            <div className="flex justify-between text-[10px] font-black uppercase tracking-wider text-indigo-600">
                                <span>Uploading Documents...</span>
                                <span>{progress.percentage}%</span>
                            </div>
                            <Progress value={progress.percentage} className="h-1.5" />
                        </div>
                    )}

                    <div className="pt-4">
                        <Button
                            type="submit"
                            disabled={processing}
                            className="w-full h-14 rounded-2xl bg-indigo-600 hover:bg-indigo-700 shadow-xl shadow-indigo-100 font-black uppercase tracking-widest text-xs"
                        >
                            {processing ? (
                                <span className="flex items-center gap-2">
                                    <Clock className="w-4 h-4 animate-spin" />
                                    Processing Submission...
                                </span>
                            ) : "Submit for Verification"}
                        </Button>
                        <p className="mt-4 text-center text-[10px] text-slate-400 font-medium">
                            By submitting, you agree to our <span className="text-indigo-600 underline">Privacy Policy</span> regarding data handling.
                        </p>
                    </div>
                </form>
            )}

            {kyc && kyc.status !== 'rejected' && (
                <div className="bg-slate-50/50 rounded-[2rem] p-8 border border-slate-100">
                    <h4 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-6 flex items-center gap-2">
                        <Info className="w-4 h-4 text-indigo-500" />
                        Submitted Documents
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                        {user.kyc?.documents?.map((doc, idx) => (
                            <div key={idx} className="bg-white p-4 rounded-xl border border-slate-100 flex items-center gap-3 shadow-sm group">
                                <div className="w-10 h-10 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                                    <FileText className="w-5 h-5" />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <p className="text-[10px] font-black uppercase text-slate-400 tracking-tighter leading-none mb-1">
                                        {doc.document_type.replace('_', ' ')}
                                    </p>
                                    <p className="text-xs font-bold text-slate-700 truncate">
                                        {doc.file_name}
                                    </p>
                                </div>
                                <a
                                    href={doc.image_url}
                                    target="_blank"
                                    className="p-2 rounded-lg bg-slate-50 text-slate-400 hover:bg-slate-100 opacity-0 group-hover:opacity-100 transition-all"
                                    title="View Document"
                                >
                                    <FileText className="w-4 h-4" />
                                </a>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}
