import React, { useState } from 'react';
import { Head, useForm, Link } from '@inertiajs/react';
import ProfileLayout from '@/Pages/Profile/Layout';
import { Upload, X, AlertCircle, CheckCircle2, ArrowLeft, Loader2 } from 'lucide-react';

export default function Create({ units }) {
    const [previews, setPreviews] = useState([]);

    const { data, setData, post, processing, errors, reset } = useForm({
        inventory_unit_id: units.length === 1 ? units[0].id : '',
        problem_description: '',
        media: [],
    });

    const handleFileChange = (e) => {
        const files = Array.from(e.target.files);
        setData('media', [...data.media, ...files]);

        const newPreviews = files.map(file => URL.createObjectURL(file));
        setPreviews([...previews, ...newPreviews]);
    };

    const removeFile = (index) => {
        const newMedia = [...data.media];
        newMedia.splice(index, 1);
        setData('media', newMedia);

        const newPreviews = [...previews];
        URL.revokeObjectURL(newPreviews[index]);
        newPreviews.splice(index, 1);
        setPreviews(newPreviews);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        post(route('profile.maintenance.store'), {
            forceFormData: true,
            onSuccess: () => reset(),
        });
    };

    return (
        <ProfileLayout>
            <Head title="Raise Maintenance Ticket" />

            <div className="flex flex-col gap-6">
                {/* Header */}
                <div className="flex items-center gap-4">
                    <Link
                        href={route('profile.maintenance.index')}
                        className="rounded-xl border border-slate-200 p-2 text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900"
                    >
                        <ArrowLeft className="h-5 w-5" />
                    </Link>
                    <div>
                        <h2 className="text-2xl font-bold text-slate-900 font-display">Raise Ticket</h2>
                        <p className="mt-1 text-slate-500">Please provide details about the issue</p>
                    </div>
                </div>

                {units.length > 0 ? (
                    <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-8 lg:grid-cols-3">
                        {/* Left Column: Form Fields */}
                        <div className="lg:col-span-2 space-y-6">
                            <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm sm:p-8">
                                <div className="grid gap-6">
                                    {/* Unit Selection */}
                                    <div>
                                        <label className="mb-2 block text-sm font-bold text-slate-700">
                                            Select Unit <span className="text-rose-500">*</span>
                                        </label>
                                        <select
                                            value={data.inventory_unit_id}
                                            onChange={e => setData('inventory_unit_id', e.target.value)}
                                            className={`w-full rounded-xl border p-3 text-sm transition-all focus:ring-2 focus:ring-primary/20 ${errors.inventory_unit_id ? 'border-rose-500 ring-rose-500/10' : 'border-slate-200 focus:border-primary'}`}
                                        >
                                            <option value="">Select a unit affected</option>
                                            {units.map(unit => (
                                                <option key={unit.id} value={unit.id}>
                                                    {unit.variant_name} ({unit.serial_number || unit.model_number}) - Order: {unit.order_no}
                                                </option>
                                            ))}
                                        </select>
                                        {errors.inventory_unit_id && (
                                            <p className="mt-1.5 flex items-center gap-1.5 text-sm text-rose-500">
                                                <AlertCircle className="h-4 w-4" />
                                                {errors.inventory_unit_id}
                                            </p>
                                        )}
                                    </div>

                                    {/* Problem Description */}
                                    <div>
                                        <label className="mb-2 block text-sm font-bold text-slate-700">
                                            Problem Description <span className="text-rose-500">*</span>
                                        </label>
                                        <textarea
                                            rows="6"
                                            placeholder="Please describe the problem in detail (e.g., when it started, symptoms, any error codes)..."
                                            value={data.problem_description}
                                            onChange={e => setData('problem_description', e.target.value)}
                                            className={`w-full rounded-xl border p-3 text-sm transition-all focus:ring-2 focus:ring-primary/20 ${errors.problem_description ? 'border-rose-500 ring-rose-500/10' : 'border-slate-200 focus:border-primary'}`}
                                        ></textarea>
                                        {errors.problem_description && (
                                            <p className="mt-1.5 flex items-center gap-1.5 text-sm text-rose-500">
                                                <AlertCircle className="h-4 w-4" />
                                                {errors.problem_description}
                                            </p>
                                        )}
                                    </div>

                                    {/* Media Upload */}
                                    <div>
                                        <label className="mb-2 block text-sm font-bold text-slate-700">
                                            Photos (Optional)
                                        </label>
                                        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                                            {previews.map((url, index) => (
                                                <div key={index} className="relative aspect-square overflow-hidden rounded-xl border border-slate-200 group">
                                                    <img src={url} alt="Preview" className="h-full w-full object-cover" />
                                                    <button
                                                        type="button"
                                                        onClick={() => removeFile(index)}
                                                        className="absolute right-1.5 top-1.5 rounded-lg bg-slate-900/60 p-1.5 text-white backdrop-blur-md transition-all hover:bg-rose-500"
                                                    >
                                                        <X className="h-3.5 w-3.5" />
                                                    </button>
                                                </div>
                                            ))}

                                            {previews.length < 5 && (
                                                <label className="flex aspect-square cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-200 bg-slate-50 transition-all hover:border-primary hover:bg-primary/5">
                                                    <div className="flex flex-col items-center text-slate-400">
                                                        <Upload className="mb-2 h-6 w-6" />
                                                        <span className="text-xs font-medium">Add Photo</span>
                                                    </div>
                                                    <input
                                                        type="file"
                                                        multiple
                                                        accept="image/*"
                                                        className="hidden"
                                                        onChange={handleFileChange}
                                                    />
                                                </label>
                                            )}
                                        </div>
                                        <p className="mt-2 text-xs text-slate-500">
                                            Up to 5 images (Max 5MB each). Supporting JPG, PNG, GIF.
                                        </p>
                                        
                                        {/* Main media error (e.g. if media must be an array) */}
                                        {errors.media && (
                                            <p className="mt-1.5 text-sm font-medium text-rose-500 flex items-center gap-1.5">
                                                <AlertCircle className="h-4 w-4" />
                                                {errors.media}
                                            </p>
                                        )}
                                        
                                        {/* Individual file errors (media.0, media.1, etc.) */}
                                        {Object.keys(errors).map((key) => {
                                            if (key.startsWith('media.')) {
                                                return (
                                                    <p key={key} className="mt-1.5 text-sm font-medium text-rose-500 flex items-center gap-1.5 animate-in fade-in slide-in-from-top-1">
                                                        <AlertCircle className="h-4 w-4" />
                                                        {errors[key]}
                                                    </p>
                                                );
                                            }
                                            return null;
                                        })}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Right Column: Info/Submit */}
                        <div className="space-y-6">
                            <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
                                <h3 className="font-bold text-slate-900">Maintenance Policy</h3>
                                <ul className="mt-4 space-y-3">
                                    <li className="flex gap-3 text-sm text-slate-600">
                                        <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-500" />
                                        <span>Response time: Within 24-48 working hours.</span>
                                    </li>
                                    <li className="flex gap-3 text-sm text-slate-600">
                                        <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-500" />
                                        <span>Technician visit: Scheduled as per availability.</span>
                                    </li>
                                    <li className="flex gap-3 text-sm text-slate-600">
                                        <AlertCircle className="h-5 w-5 shrink-0 text-amber-500" />
                                        <span>Damages due to misuse may be chargeable.</span>
                                    </li>
                                </ul>

                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="mt-8 w-full rounded-xl bg-slate-900 py-3.5 text-sm font-bold text-white shadow-lg transition-all hover:bg-slate-800 disabled:opacity-70 disabled:cursor-not-allowed"
                                >
                                    {processing ? (
                                        <span className="flex items-center justify-center gap-2">
                                            <Loader2 className="h-4 w-4 animate-spin" />
                                            Submitting...
                                        </span>
                                    ) : (
                                        'Submit Ticket'
                                    )}
                                </button>
                            </div>

                            <div className="rounded-2xl bg-amber-50 p-6 border border-amber-100">
                                <h4 className="flex items-center gap-2 font-bold text-amber-800">
                                    <AlertCircle className="h-5 w-5" />
                                    Important Note
                                </h4>
                                <p className="mt-2 text-xs leading-relaxed text-amber-700">
                                    For urgent safety concerns, please contact our emergency helpline immediately at <strong className="whitespace-nowrap">+91 9777049180</strong>.
                                </p>
                            </div>
                        </div>
                    </form>
                ) : (
                    <div className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-200 py-20 text-center bg-white">
                        <div className="mb-4 rounded-full bg-slate-100 p-4">
                            <AlertCircle className="h-8 w-8 text-slate-400" />
                        </div>
                        <h3 className="text-xl font-bold text-slate-900">No active rentals found</h3>
                        <p className="mt-2 text-slate-500 max-w-md mx-auto px-4">
                            You need to have an active rental to raise a maintenance ticket. Please rent a product first to continue.
                        </p>
                        <Link
                            href={route('home')}
                            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-primary px-8 py-3 text-sm font-bold text-white shadow-lg shadow-primary/20 transition-all hover:bg-primary/90 hover:scale-[1.02] active:scale-95"
                        >
                            Browse Our Products
                        </Link>
                    </div>
                )}
            </div>
        </ProfileLayout>
    );
}
