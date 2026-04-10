import { useState } from 'react';
import { useForm } from '@inertiajs/react';
import { MapPin, Phone, User, Plus, Trash2, CheckCircle, Home, Briefcase, Globe, Loader2, ArrowLeft, Edit2, X, Save } from 'lucide-react';

export default function AddressInfo({ addresses = [] }) {
    const [showForm, setShowForm] = useState(false);
    const [editingAddress, setEditingAddress] = useState(null);

    const { data, setData, post, delete: destroy, patch, processing, errors, reset, clearErrors } = useForm({
        label: 'Home',
        full_name: '',
        phone: '',
        address_line1: '',
        address_line2: '',
        city: '',
        state: '',
        postal_code: '',
        country: 'India',
        is_default: false,
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        if (editingAddress) {
            patch(route('profile.address.update', editingAddress.id), {
                onSuccess: () => {
                    reset();
                    setShowForm(false);
                    setEditingAddress(null);
                },
            });
        } else {
            post(route('profile.address.store'), {
                onSuccess: () => {
                    reset();
                    setShowForm(false);
                },
            });
        }
    };

    const handleEdit = (address) => {
        setEditingAddress(address);
        setData({
            label: address.label || 'Home',
            full_name: address.full_name || '',
            phone: address.phone || '',
            address_line1: address.address_line1 || '',
            address_line2: address.address_line2 || '',
            city: address.city || '',
            state: address.state || '',
            postal_code: address.postal_code || '',
            country: address.country || 'India',
            is_default: address.is_default || false,
        });
        setShowForm(true);
        clearErrors();
    };

    const handleDelete = (id) => {
        if (confirm('Are you sure you want to delete this address?')) {
            destroy(route('profile.address.destroy', id));
        }
    };

    const handleSetDefault = (id) => {
        patch(route('profile.address.default', id));
    };

    const handleCancel = () => {
        setShowForm(false);
        setEditingAddress(null);
        reset();
    };

    const labels = [
        { value: 'Home', icon: Home },
        { value: 'Office', icon: Briefcase },
        { value: 'Other', icon: MapPin },
    ];

    return (
        <div className="animate-in fade-in duration-500">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 gap-4">
                <div>
                    <h3 className="text-2xl font-bold font-display text-slate-900">Address Book</h3>
                    <p className="mt-1 text-sm text-slate-500">Manage your shipping and billing addresses.</p>
                </div>
                {!showForm && (
                    <button
                        onClick={() => { setShowForm(true); setEditingAddress(null); reset(); clearErrors(); }}
                        className="flex items-center gap-2 px-4 py-2 rounded-xl bg-primary text-white font-bold text-sm hover:bg-primary-dark transition-all shadow-lg shadow-primary/20"
                    >
                        <Plus className="h-4 w-4" />
                        Add New Address
                    </button>
                )}
            </div>

            {showForm ? (
                <div className="animate-in slide-in-from-top-4 duration-300">
                    <form onSubmit={handleSubmit} className="bg-slate-50/50 rounded-2xl border border-slate-100 p-6 sm:p-8">
                        <div className="flex items-center justify-between mb-8">
                            <h4 className="text-lg font-bold font-display text-slate-900 flex items-center gap-2">
                                <MapPin className="h-5 w-5 text-primary" />
                                {editingAddress ? 'Update Address' : 'New Address Details'}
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
                            {/* Label Selection */}
                            <div className="md:col-span-2">
                                <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">Address Label</label>
                                <div className="flex flex-wrap gap-3">
                                    {labels.map((l) => (
                                        <button
                                            key={l.value}
                                            type="button"
                                            onClick={() => setData('label', l.value)}
                                            className={`flex items-center gap-2 px-4 py-2 rounded-xl border font-bold text-sm transition-all ${data.label === l.value
                                                ? 'bg-primary border-primary text-white shadow-md'
                                                : 'bg-white border-slate-200 text-slate-600 hover:border-primary/50'
                                                }`}
                                        >
                                            <l.icon className="h-4 w-4" />
                                            {l.value}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Full Name */}
                            <div className="space-y-1">
                                <label className="block text-xs font-bold uppercase tracking-wider text-slate-400">Full Name</label>
                                <div className="relative">
                                    <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                                    <input
                                        type="text"
                                        placeholder="Receiver's name"
                                        value={data.full_name}
                                        onChange={e => setData('full_name', e.target.value)}
                                        className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                                    />
                                </div>
                                {errors.full_name && <p className="text-xs text-rose-500 font-medium">{errors.full_name}</p>}
                            </div>

                            {/* Phone */}
                            <div className="space-y-1">
                                <label className="block text-xs font-bold uppercase tracking-wider text-slate-400">Phone Number</label>
                                <div className="relative">
                                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                                    <input
                                        type="tel"
                                        placeholder="+91 XXXXX XXXXX"
                                        value={data.phone}
                                        onChange={e => setData('phone', e.target.value)}
                                        className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                                    />
                                </div>
                                {errors.phone && <p className="text-xs text-rose-500 font-medium">{errors.phone}</p>}
                            </div>

                            {/* Address Line 1 */}
                            <div className="md:col-span-2 space-y-1">
                                <label className="block text-xs font-bold uppercase tracking-wider text-slate-400">Address Line 1</label>
                                <input
                                    type="text"
                                    placeholder="Flat, House no., Building, Company, Apartment"
                                    value={data.address_line1}
                                    onChange={e => setData('address_line1', e.target.value)}
                                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                                />
                                {errors.address_line1 && <p className="text-xs text-rose-500 font-medium">{errors.address_line1}</p>}
                            </div>

                            {/* Address Line 2 */}
                            <div className="md:col-span-2 space-y-1">
                                <label className="block text-xs font-bold uppercase tracking-wider text-slate-400">Address Line 2 (Optional)</label>
                                <input
                                    type="text"
                                    placeholder="Area, Colony, Street, Sector, Village"
                                    value={data.address_line2}
                                    onChange={e => setData('address_line2', e.target.value)}
                                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                                />
                            </div>

                            {/* City & State */}
                            <div className="space-y-1">
                                <label className="block text-xs font-bold uppercase tracking-wider text-slate-400">City</label>
                                <input
                                    type="text"
                                    value={data.city}
                                    onChange={e => setData('city', e.target.value)}
                                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                                />
                                {errors.city && <p className="text-xs text-rose-500 font-medium">{errors.city}</p>}
                            </div>

                            <div className="space-y-1">
                                <label className="block text-xs font-bold uppercase tracking-wider text-slate-400">State / Region</label>
                                <input
                                    type="text"
                                    value={data.state}
                                    onChange={e => setData('state', e.target.value)}
                                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                                />
                            </div>

                            {/* Postal Code & Country */}
                            <div className="space-y-1">
                                <label className="block text-xs font-bold uppercase tracking-wider text-slate-400">PIN / Postal Code</label>
                                <input
                                    type="text"
                                    value={data.postal_code}
                                    onChange={e => setData('postal_code', e.target.value)}
                                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                                />
                            </div>

                            <div className="space-y-1">
                                <label className="block text-xs font-bold uppercase tracking-wider text-slate-400">Country</label>
                                <div className="relative">
                                    <Globe className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                                    <input
                                        type="text"
                                        value={data.country}
                                        onChange={e => setData('country', e.target.value)}
                                        className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                                    />
                                </div>
                                {errors.country && <p className="text-xs text-rose-500 font-medium">{errors.country}</p>}
                            </div>

                            {/* Default Checkbox */}
                            <div className="md:col-span-2">
                                <label className="flex items-center gap-3 cursor-pointer group">
                                    <div className="relative flex items-center">
                                        <input
                                            type="checkbox"
                                            checked={data.is_default}
                                            onChange={e => setData('is_default', e.target.checked)}
                                            className="w-5 h-5 rounded border-slate-200 text-primary focus:ring-primary/20 cursor-pointer"
                                        />
                                    </div>
                                    <span className="text-sm font-semibold text-slate-600 group-hover:text-slate-900 transition-colors">
                                        Set as primary shipping address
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
                                {editingAddress ? 'Update Address' : 'Save Address'}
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
                    {addresses.length === 0 ? (
                        <div className="md:col-span-2 py-20 bg-slate-50 border-2 border-dashed border-slate-200 rounded-3xl flex flex-col items-center justify-center text-slate-400">
                            <div className="p-4 rounded-2xl bg-white shadow-sm mb-4">
                                <MapPin className="h-8 w-8 text-slate-300" />
                            </div>
                            <p className="font-semibold">No addresses saved yet</p>
                            <p className="text-sm mt-1">Add your first address to get started.</p>
                            <button
                                onClick={() => setShowForm(true)}
                                className="mt-6 text-primary font-bold text-sm flex items-center gap-2 hover:gap-3 transition-all"
                            >
                                <Plus className="h-4 w-4" />
                                Create New Address
                            </button>
                        </div>
                    ) : (
                        addresses.map((address) => {
                            const LabelIcon = labels.find(l => l.value === address.label)?.icon || MapPin;
                            return (
                                <div
                                    key={address.id}
                                    className={`relative group p-6 rounded-2xl border-2 transition-all duration-300 ${address.is_default
                                        ? 'border-primary bg-primary/[0.02]'
                                        : 'border-slate-100 bg-white hover:border-slate-200 hover:shadow-md'
                                        }`}
                                >
                                    <div className="flex items-start justify-between mb-4">
                                        <div className="flex items-center gap-3">
                                            <div className={`p-2.5 rounded-xl ${address.is_default ? 'bg-primary text-white' : 'bg-slate-100 text-slate-400'}`}>
                                                <LabelIcon className="h-5 w-5" />
                                            </div>
                                            <div>
                                                <h4 className="font-bold text-slate-900">{address.label || 'Address'}</h4>
                                                {address.is_default && (
                                                    <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-primary">
                                                        <CheckCircle className="h-2.5 w-2.5" />
                                                        Primary
                                                    </span>
                                                )}
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                            <button
                                                onClick={() => handleEdit(address)}
                                                className="p-2 rounded-lg text-slate-400 hover:text-primary hover:bg-primary/10 transition-all"
                                                title="Edit Address"
                                            >
                                                <Edit2 className="h-4 w-4" />
                                            </button>
                                            {!address.is_default && (
                                                <button
                                                    onClick={() => handleSetDefault(address.id)}
                                                    className="p-2 rounded-lg text-slate-400 hover:text-primary hover:bg-primary/10 transition-all"
                                                    title="Set as Default"
                                                >
                                                    <CheckCircle className="h-4 w-4" />
                                                </button>
                                            )}
                                            <button
                                                onClick={() => handleDelete(address.id)}
                                                className="p-2 rounded-lg text-slate-400 hover:text-rose-500 hover:bg-rose-50 transition-all"
                                                title="Delete Address"
                                            >
                                                <Trash2 className="h-4 w-4" />
                                            </button>
                                        </div>
                                    </div>

                                    <div className="space-y-1 ml-1">
                                        <p className="font-bold text-slate-800">{address.full_name}</p>
                                        <p className="text-sm text-slate-500 leading-relaxed">
                                            {address.address_line1}, {address.address_line2 && `${address.address_line2}, `}
                                            <br />
                                            {address.city}, {address.state && `${address.state}, `}{address.postal_code}
                                            <br />
                                            {address.country}
                                        </p>
                                        {address.phone && (
                                            <p className="text-sm text-slate-600 font-medium flex items-center gap-2 mt-3 pt-3 border-t border-slate-50">
                                                <Phone className="h-3.5 w-3.5 text-slate-400" />
                                                {address.phone}
                                            </p>
                                        )}
                                    </div>
                                </div>
                            );
                        })
                    )}
                </div>
            )}
        </div>
    );
}

// Separate SVG components for cleaner code
function close({ className }) {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>
    )
}

function SaveIco({ className }) {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z" /><polyline points="17 21 17 13 7 13 7 21" /><polyline points="7 3 7 8 15 8" /></svg>
    )
}
