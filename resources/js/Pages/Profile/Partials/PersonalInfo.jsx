import { useState } from 'react';
import { useForm } from '@inertiajs/react';
import { User, Mail, Phone, Calendar, Shield, CheckCircle, Edit2, X, Save, Loader2 } from 'lucide-react';

export default function PersonalInfo({ user }) {
    const [isEditing, setIsEditing] = useState(false);

    const { data, setData, patch, processing, errors, reset, recentlySuccessful } = useForm({
        name: user.name || '',
        phone: user.phone || '',
        alternate_phone: user.alternate_phone || '',
        dob: user.dob || '',
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        patch(route('profile.update'), {
            preserveScroll: true,
            onSuccess: () => setIsEditing(false),
        });
    };

    const handleCancel = () => {
        reset();
        setIsEditing(false);
    };

    const infoItems = [
        { id: 'name', label: 'Full Name', value: user.name, icon: User, editable: true },
        { id: 'email', label: 'Email Address', value: user.email, icon: Mail, editable: false },
        { id: 'phone', label: 'Primary Phone', value: user.phone || 'Not provided', icon: Phone, editable: true },
        { id: 'alternate_phone', label: 'Alternate Phone', value: user.alternate_phone || 'Not provided', icon: Phone, editable: true },
        { id: 'dob', label: 'Date of Birth', value: user.dob || 'Not provided', icon: Calendar, editable: true },
        { id: 'role', label: 'Role', value: user.role === 'admin' ? 'Administrator' : 'User', icon: Shield, editable: false },
    ];

    return (
        <div className="animate-in fade-in duration-500">
            {/* Header Section */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 gap-4">
                <div>
                    <h3 className="text-2xl font-bold font-display text-slate-900">Personal Information</h3>
                    <p className="mt-1 text-sm text-slate-500">Your basic account details and identity information.</p>
                </div>
                <div className="flex items-center gap-3">
                    {recentlySuccessful && (
                        <span className="text-emerald-500 text-sm font-bold flex items-center gap-1 animate-out fade-out fill-mode-forwards duration-1000 delay-2000">
                            <CheckCircle className="h-4 w-4" />
                            Saved!
                        </span>
                    )}
                    {!isEditing ? (
                        <button
                            onClick={() => setIsEditing(true)}
                            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-primary/10 text-primary font-bold text-sm hover:bg-primary/20 transition-all"
                        >
                            <Edit2 className="h-4 w-4" />
                            Edit Profile
                        </button>
                    ) : (
                        <div className="flex items-center gap-2">
                            <button
                                onClick={handleCancel}
                                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-100 text-slate-600 font-bold text-sm hover:bg-slate-200 transition-all"
                            >
                                <X className="h-4 w-4" />
                                Cancel
                            </button>
                        </div>
                    )}
                </div>
            </div>

            {/* Content Section */}
            <form onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 transition-all duration-300">
                    {infoItems.map((item) => {
                        const Icon = item.icon;
                        const isFieldEditing = isEditing && item.editable;

                        return (
                            <div key={item.id} className={`group p-5 rounded-2xl border transition-all duration-300 ${isFieldEditing
                                    ? 'border-primary ring-1 ring-primary bg-white shadow-lg'
                                    : 'border-slate-100 bg-slate-50/50 hover:bg-white hover:shadow-md hover:border-primary/20'
                                }`}>
                                <div className="flex items-start gap-4">
                                    <div className={`p-3 rounded-xl shadow-sm transition-colors ${isFieldEditing
                                            ? 'bg-primary text-white'
                                            : 'bg-white text-slate-400 group-hover:bg-primary/10 group-hover:text-primary'
                                        }`}>
                                        <Icon className="h-5 w-5" />
                                    </div>
                                    <div className="flex-1">
                                        <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">{item.label}</p>

                                        {isFieldEditing ? (
                                            <div className="mt-1">
                                                <input
                                                    type={item.id === 'dob' ? 'date' : 'text'}
                                                    value={data[item.id]}
                                                    onChange={(e) => setData(item.id, e.target.value)}
                                                    className="w-full bg-transparent border-none p-0 text-lg font-semibold text-slate-900 focus:ring-0"
                                                    disabled={processing}
                                                    autoFocus={item.id === 'name'}
                                                />
                                                {errors[item.id] && (
                                                    <p className="mt-1 text-xs text-rose-500 font-medium">{errors[item.id]}</p>
                                                )}
                                            </div>
                                        ) : (
                                            <p className="text-lg font-semibold text-slate-900 truncate">
                                                {item.value || (
                                                    <span className="text-slate-400 italic font-normal text-sm">Not provided</span>
                                                )}
                                            </p>
                                        )}
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Footer Save Button - Visible only in Edit mode */}
                {isEditing && (
                    <div className="mt-12 animate-in slide-in-from-bottom-4 duration-300">
                        <div className="p-6 rounded-2xl bg-slate-900 text-white overflow-hidden relative group">
                            <div className="absolute top-0 right-0 -mr-16 -mt-16 h-48 w-48 bg-primary/20 rounded-full blur-3xl transition-transform group-hover:scale-110"></div>

                            <div className="relative z-10 flex flex-col sm:flex-row items-center justify-between gap-6">
                                <div>
                                    <h4 className="text-lg font-bold font-display text-white">Review your changes</h4>
                                    <p className="text-slate-400 text-sm mt-1 italic">Click save to apply the updates to your account.</p>
                                </div>
                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="flex items-center gap-2 whitespace-nowrap px-8 py-4 rounded-xl bg-primary text-white font-bold text-sm hover:bg-primary-dark transition-all shadow-lg shadow-primary/20 disabled:opacity-50 disabled:cursor-not-allowed group"
                                >
                                    {processing ? (
                                        <Loader2 className="h-5 w-5 animate-spin" />
                                    ) : (
                                        <Save className="h-5 w-5 transition-transform group-hover:scale-110" />
                                    )}
                                    {processing ? 'Saving...' : 'Save Changes'}
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </form>
        </div>
    );
}
