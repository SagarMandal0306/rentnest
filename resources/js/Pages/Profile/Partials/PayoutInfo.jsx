import { useState } from 'react';
import { useForm } from '@inertiajs/react';
import { CreditCard, Plus, Trash2, CheckCircle, Smartphone, Building2, Loader2, X, Save, Edit2, AlertCircle } from 'lucide-react';

export default function PayoutInfo({ payoutDetails = [] }) {
    const [showForm, setShowForm] = useState(false);
    const [editingPayout, setEditingPayout] = useState(null);

    const { data, setData, post, delete: destroy, patch, processing, errors, reset, clearErrors } = useForm({
        type: 'bank',
        account_holder_name: '',
        account_number: '',
        ifsc_code: '',
        bank_name: '',
        upi_id: '',
        is_default: false,
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        if (editingPayout) {
            patch(route('profile.payout.update', editingPayout.id), {
                onSuccess: () => {
                    reset();
                    setShowForm(false);
                    setEditingPayout(null);
                },
            });
        } else {
            post(route('profile.payout.store'), {
                onSuccess: () => {
                    reset();
                    setShowForm(false);
                },
            });
        }
    };

    const handleEdit = (payout) => {
        setEditingPayout(payout);
        setData({
            type: payout.type || 'bank',
            account_holder_name: payout.account_holder_name || '',
            account_number: payout.account_number || '',
            ifsc_code: payout.ifsc_code || '',
            bank_name: payout.bank_name || '',
            upi_id: payout.upi_id || '',
            is_default: payout.is_default || false,
        });
        setShowForm(true);
        clearErrors();
    };

    const handleDelete = (id) => {
        if (confirm('Are you sure you want to remove this payout method?')) {
            destroy(route('profile.payout.destroy', id));
        }
    };

    const handleSetDefault = (id) => {
        patch(route('profile.payout.default', id));
    };

    const handleCancel = () => {
        setShowForm(false);
        setEditingPayout(null);
        reset();
    };

    return (
        <div className="animate-in fade-in duration-500">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 gap-4">
                <div>
                    <h3 className="text-2xl font-bold font-display text-slate-900">Payout Methods</h3>
                    <p className="mt-1 text-sm text-slate-500">Manage how you receive your earnings and refunds.</p>
                </div>
                {!showForm && payoutDetails.length < 5 && (
                    <button
                        onClick={() => { setShowForm(true); setEditingPayout(null); reset(); clearErrors(); }}
                        className="flex items-center gap-2 px-4 py-2 rounded-xl bg-primary text-white font-bold text-sm hover:bg-primary-dark transition-all shadow-lg shadow-primary/20"
                    >
                        <Plus className="h-4 w-4" />
                        Add Payout Method
                    </button>
                )}
            </div>

            {payoutDetails.length >= 5 && !showForm && (
                <div className="mb-6 p-4 bg-amber-50 border border-amber-200 rounded-2xl flex items-center gap-3 text-amber-700">
                    <AlertCircle className="h-5 w-5 shrink-0" />
                    <p className="text-sm font-medium">You have reached the maximum limit of 5 payout methods. Remove one to add a new one.</p>
                </div>
            )}

            {showForm ? (
                <div className="animate-in slide-in-from-top-4 duration-300">
                    <form onSubmit={handleSubmit} className="bg-slate-50/50 rounded-2xl border border-slate-100 p-6 sm:p-8">
                        <div className="flex items-center justify-between mb-8">
                            <h4 className="text-lg font-bold font-display text-slate-900 flex items-center gap-2">
                                <CreditCard className="h-5 w-5 text-primary" />
                                {editingPayout ? 'Update Payout Method' : 'New Payout Details'}
                            </h4>
                            <button
                                type="button"
                                onClick={handleCancel}
                                className="p-2 rounded-lg hover:bg-slate-200 text-slate-400 transition-colors"
                            >
                                <X className="h-5 w-5" />
                            </button>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {/* Type Selection */}
                            <div className="md:col-span-2">
                                <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">Payout Type</label>
                                <div className="flex flex-wrap gap-3">
                                    {[
                                        { value: 'bank', label: 'Bank Transfer', icon: Building2 },
                                        { value: 'upi', label: 'UPI Payment', icon: Smartphone },
                                    ].map((t) => (
                                        <button
                                            key={t.value}
                                            type="button"
                                            onClick={() => setData('type', t.value)}
                                            className={`flex items-center gap-2 px-4 py-2 rounded-xl border font-bold text-sm transition-all ${data.type === t.value
                                                ? 'bg-primary border-primary text-white shadow-md'
                                                : 'bg-white border-slate-200 text-slate-600 hover:border-primary/50'
                                                }`}
                                        >
                                            <t.icon className="h-4 w-4" />
                                            {t.label}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {data.type === 'bank' ? (
                                <>
                                    {/* Account Holder Name */}
                                    <div className="md:col-span-2 space-y-1">
                                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-400">Account Holder Name</label>
                                        <input
                                            type="text"
                                            placeholder="Enter full name as per bank records"
                                            value={data.account_holder_name}
                                            onChange={e => setData('account_holder_name', e.target.value)}
                                            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                                        />
                                        {errors.account_holder_name && <p className="text-xs text-rose-500 font-medium">{errors.account_holder_name}</p>}
                                    </div>

                                    {/* Bank Name */}
                                    <div className="space-y-1">
                                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-400">Bank Name</label>
                                        <input
                                            type="text"
                                            placeholder="e.g. HDFC Bank, SBI"
                                            value={data.bank_name}
                                            onChange={e => setData('bank_name', e.target.value)}
                                            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                                        />
                                        {errors.bank_name && <p className="text-xs text-rose-500 font-medium">{errors.bank_name}</p>}
                                    </div>

                                    {/* IFSC Code */}
                                    <div className="space-y-1">
                                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-400">IFSC Code</label>
                                        <input
                                            type="text"
                                            placeholder="e.g. HDFC0001234"
                                            value={data.ifsc_code}
                                            onChange={e => setData('ifsc_code', e.target.value)}
                                            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all uppercase"
                                        />
                                        {errors.ifsc_code && <p className="text-xs text-rose-500 font-medium">{errors.ifsc_code}</p>}
                                    </div>

                                    {/* Account Number */}
                                    <div className="md:col-span-2 space-y-1">
                                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-400">Account Number</label>
                                        <input
                                            type="text"
                                            placeholder="Enter your bank account number"
                                            value={data.account_number}
                                            onChange={e => setData('account_number', e.target.value)}
                                            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                                        />
                                        {errors.account_number && <p className="text-xs text-rose-500 font-medium">{errors.account_number}</p>}
                                    </div>
                                </>
                            ) : (
                                <div className="md:col-span-2 space-y-1">
                                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-400">UPI ID / VPA</label>
                                    <div className="relative">
                                        <Smartphone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                                        <input
                                            type="text"
                                            placeholder="e.g. username@okaxis or 9876543210@upi"
                                            value={data.upi_id}
                                            onChange={e => setData('upi_id', e.target.value)}
                                            className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                                        />
                                    </div>
                                    {errors.upi_id && <p className="text-xs text-rose-500 font-medium">{errors.upi_id}</p>}
                                </div>
                            )}

                            {/* Default Checkbox */}
                            <div className="md:col-span-2">
                                <label className="flex items-center gap-3 cursor-pointer group">
                                    <input
                                        type="checkbox"
                                        checked={data.is_default}
                                        onChange={e => setData('is_default', e.target.checked)}
                                        className="w-5 h-5 rounded border-slate-200 text-primary focus:ring-primary/20 cursor-pointer"
                                    />
                                    <span className="text-sm font-semibold text-slate-600 group-hover:text-slate-900 transition-colors">
                                        Set as primary payout method
                                    </span>
                                </label>
                            </div>
                        </div>

                        <div className="mt-10 flex gap-4">
                            <button
                                type="submit"
                                disabled={processing}
                                className="flex-1 flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-primary text-white font-bold text-sm hover:bg-primary-dark transition-all shadow-lg shadow-primary/20 disabled:opacity-50"
                            >
                                {processing ? <Loader2 className="h-5 w-5 animate-spin" /> : <Save className="h-5 w-5" />}
                                {editingPayout ? 'Update Method' : 'Save Payout Method'}
                            </button>
                            <button
                                type="button"
                                onClick={handleCancel}
                                className="px-6 py-4 rounded-xl bg-white border border-slate-200 text-slate-600 font-bold text-sm hover:bg-slate-50 transition-all"
                            >
                                Cancel
                            </button>
                        </div>
                    </form>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {payoutDetails.length === 0 ? (
                        <div className="md:col-span-2 py-20 bg-slate-50 border-2 border-dashed border-slate-200 rounded-3xl flex flex-col items-center justify-center text-slate-400 text-center px-6">
                            <div className="p-4 rounded-2xl bg-white shadow-sm mb-4">
                                <CreditCard className="h-8 w-8 text-slate-300" />
                            </div>
                            <p className="font-semibold text-slate-600">No payout methods added</p>
                            <p className="text-sm mt-1 max-w-xs">Add your bank account or UPI ID to receive payments and refunds.</p>
                            <button
                                onClick={() => setShowForm(true)}
                                className="mt-6 px-6 py-3 rounded-xl bg-primary text-white font-bold text-sm hover:bg-primary-dark transition-all shadow-lg shadow-primary/20"
                            >
                                <Plus className="h-4 w-4 inline mr-2" />
                                Add First Method
                            </button>
                        </div>
                    ) : (
                        payoutDetails.map((payout) => (
                            <div
                                key={payout.id}
                                className={`relative group p-6 rounded-2xl border-2 transition-all duration-300 ${payout.is_default
                                    ? 'border-primary bg-primary/[0.02]'
                                    : 'border-slate-100 bg-white hover:border-slate-200 hover:shadow-md'
                                    }`}
                            >
                                <div className="flex items-start justify-between mb-4">
                                    <div className="flex items-center gap-3">
                                        <div className={`p-2.5 rounded-xl ${payout.is_default ? 'bg-primary text-white' : 'bg-slate-100 text-slate-400'}`}>
                                            {payout.type === 'bank' ? <Building2 className="h-5 w-5" /> : <Smartphone className="h-5 w-5" />}
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-slate-900">{payout.type === 'bank' ? 'Bank Account' : 'UPI ID'}</h4>
                                            {payout.is_default && (
                                                <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-primary">
                                                    <CheckCircle className="h-2.5 w-2.5" />
                                                    Primary
                                                </span>
                                            )}
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-1 sm:opacity-0 group-hover:opacity-100 transition-opacity">
                                        <button
                                            onClick={() => handleEdit(payout)}
                                            className="p-2 rounded-lg text-slate-400 hover:text-primary hover:bg-primary/10 transition-all"
                                            title="Edit"
                                        >
                                            <Edit2 className="h-4 w-4" />
                                        </button>
                                        {!payout.is_default && (
                                            <button
                                                onClick={() => handleSetDefault(payout.id)}
                                                className="p-2 rounded-lg text-slate-400 hover:text-primary hover:bg-primary/10 transition-all"
                                                title="Set as Default"
                                            >
                                                <CheckCircle className="h-4 w-4" />
                                            </button>
                                        )}
                                        <button
                                            onClick={() => handleDelete(payout.id)}
                                            className="p-2 rounded-lg text-slate-400 hover:text-rose-500 hover:bg-rose-50 transition-all"
                                            title="Remove"
                                        >
                                            <Trash2 className="h-4 w-4" />
                                        </button>
                                    </div>
                                </div>

                                <div className="space-y-1 ml-1">
                                    {payout.type === 'bank' ? (
                                        <>
                                            <p className="font-bold text-slate-800">{payout.account_holder_name}</p>
                                            <p className="text-sm text-slate-500 leading-relaxed font-medium">
                                                {payout.bank_name} • {payout.ifsc_code}
                                            </p>
                                            <p className="text-sm text-slate-600 font-mono tracking-wider mt-2 bg-slate-50 px-3 py-1.5 rounded-lg inline-block">
                                                {payout.account_number}
                                            </p>
                                        </>
                                    ) : (
                                        <>
                                            <p className="text-sm text-slate-500 leading-relaxed font-medium">UPI ID</p>
                                            <p className="text-sm text-slate-800 font-bold tracking-tight break-all">
                                                {payout.upi_id}
                                            </p>
                                        </>
                                    )}
                                </div>
                            </div>
                        ))
                    )}
                </div>
            )}
        </div>
    );
}
