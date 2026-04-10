import React from 'react';
import AdminLayout from '@/Layouts/AdminLayout';
import { Head, Link, router } from '@inertiajs/react';
import { Button } from '@/Components/ui/button';
import { Badge } from '@/Components/ui/badge';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/Components/ui/select";
import {
    ArrowLeft,
    Edit,
    Package,
    Clock,
    ShieldCheck,
    IndianRupee,
    CheckCircle2,
    AlertCircle,
    Calendar,
    Hash
} from 'lucide-react';

export default function Show({ variant }) {
    const handleStatusChange = (unitId, newStatus) => {
        router.patch(route('admin.rental_units.update_status', unitId), {
            status: newStatus
        }, {
            preserveScroll: true,
        });
    };

    return (
        <AdminLayout title={`Variant: ${variant.name}`}>
            <Head title={`Variant: ${variant.name}`} />

            <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-4">
                    <Link href={route('admin.rental_variants.index')}>
                        <Button variant="outline" size="icon" className="rounded-full h-10 w-10">
                            <ArrowLeft className="w-4 h-4" />
                        </Button>
                    </Link>
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight text-slate-900">Variant Details</h1>
                        <div className="flex items-center gap-2 text-slate-500 text-sm mt-1">
                            <span>{variant.rental_product.name}</span>
                            <span>•</span>
                            <span className="font-medium text-slate-700">{variant.name}</span>
                        </div>
                    </div>
                </div>
                <Link href={route('admin.rental_variants.edit', variant.id)}>
                    <Button className="rounded-xl gap-2 px-6">
                        <Edit className="w-4 h-4" />
                        Edit Variant
                    </Button>
                </Link>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Main Info Card */}
                <div className="lg:col-span-2 space-y-8">
                    {/* Packages Section */}
                    <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100">
                        <div className="flex items-center gap-2 mb-6 text-primary">
                            <Clock className="w-5 h-5" />
                            <h2 className="text-lg font-bold text-slate-900 underline underline-offset-4 decoration-primary/30">Rental Packages</h2>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {variant.packages.map((pkg) => (
                                <div key={pkg.id} className="bg-slate-50 rounded-2xl p-6 border border-slate-100 space-y-4">
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <div className="text-sm font-bold text-slate-900 mb-1">{pkg.duration_months} Months Tenure</div>
                                            <div className="text-2xl font-black text-primary">₹{pkg.monthly_price}<span className="text-xs font-normal text-slate-500 ml-1">/ mo</span></div>
                                        </div>
                                        <div className="text-right">
                                            <div className="text-[10px] uppercase tracking-wider font-bold text-slate-400 mb-1">Security Deposit</div>
                                            <div className="text-lg font-semibold text-slate-700">₹{pkg.security_deposit}</div>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-3 gap-2 pt-4 border-t border-slate-200/50">
                                        {[
                                            { label: 'Maintenance', value: pkg.maintenance_charge },
                                            { label: 'Installation', value: pkg.installation_charge },
                                            { label: 'Delivery', value: pkg.delivery_charge },
                                        ].map((charge, i) => (
                                            <div key={i}>
                                                <div className="text-[9px] uppercase font-bold text-slate-400 tracking-tight">{charge.label}</div>
                                                <div className={`text-xs font-bold ${charge.value === 'Free' ? 'text-emerald-600' : 'text-slate-700'}`}>
                                                    {charge.value === 'Free' ? 'FREE' : `₹${charge.value}`}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Inventory Units Section */}
                    <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100">
                        <div className="flex items-center gap-2 mb-6 text-primary">
                            <ShieldCheck className="w-5 h-5" />
                            <h2 className="text-lg font-bold text-slate-900 underline underline-offset-4 decoration-primary/30">Inventory Units ({variant.units.length})</h2>
                        </div>

                        {variant.units.length > 0 ? (
                            <div className="overflow-hidden border border-slate-100 rounded-2xl">
                                <table className="w-full text-left border-collapse">
                                    <thead>
                                        <tr className="bg-slate-50 border-b border-slate-100">
                                            <th className="px-4 py-3 text-[10px] font-bold uppercase text-slate-500">Serial #</th>
                                            <th className="px-4 py-3 text-[10px] font-bold uppercase text-slate-500">Brand/Model</th>
                                            <th className="px-4 py-3 text-[10px] font-bold uppercase text-slate-500">Condition</th>
                                            <th className="px-4 py-3 text-[10px] font-bold uppercase text-slate-500">Current Order</th>
                                            <th className="px-4 py-3 text-[10px] font-bold uppercase text-slate-500">Status</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-50">
                                        {variant.units.map((unit) => (
                                            <tr key={unit.id} className="hover:bg-slate-50/50 transition-colors">
                                                <td className="px-4 py-3 font-mono text-xs text-slate-600 font-bold">{unit.serial_number}</td>
                                                <td className="px-4 py-3">
                                                    <div className="text-sm font-medium text-slate-900">{unit.brand || '---'}</div>
                                                    <div className="text-[10px] text-slate-500">{unit.model_number || '---'}</div>
                                                </td>
                                                <td className="px-4 py-3">
                                                    <Badge variant="outline" className="text-[10px] capitalize shadow-none border-slate-200">
                                                        {unit.condition.replace('_', ' ')}
                                                    </Badge>
                                                </td>
                                                <td className="px-4 py-3">
                                                    {unit.status === 'rented' && unit.active_assignment?.rental_order ? (
                                                        <div className="flex flex-col">
                                                            <Link 
                                                                href={route('admin.orders.show', unit.active_assignment.rental_order.id)}
                                                                className="text-xs font-bold text-indigo-600 hover:underline"
                                                            >
                                                                #{unit.active_assignment.rental_order.order_no}
                                                            </Link>
                                                            <span className="text-[9px] text-slate-500 font-medium truncate max-w-[100px]">
                                                                {unit.active_assignment.rental_order.user?.name}
                                                            </span>
                                                        </div>
                                                    ) : (
                                                        <span className="text-[10px] text-slate-400 font-medium tracking-widest">NONE</span>
                                                    )}
                                                </td>
                                                <td className="px-4 py-3">
                                                    <Select
                                                        value={unit.status}
                                                        onValueChange={(value) => handleStatusChange(unit.id, value)}
                                                    >
                                                        <SelectTrigger className={`h-8 w-[130px] text-[10px] capitalize font-bold shadow-none border-none rounded-lg text-white ${unit.status === 'available' ? 'bg-emerald-500 hover:bg-emerald-600' :
                                                            unit.status === 'rented' ? 'bg-blue-500 hover:bg-blue-600' :
                                                                unit.status === 'maintenance' ? 'bg-amber-500 hover:bg-amber-600' :
                                                                    'bg-slate-500 hover:bg-slate-600'
                                                            }`}>
                                                            <SelectValue />
                                                        </SelectTrigger>
                                                        <SelectContent className="rounded-xl border-slate-100">
                                                            <SelectItem value="available" className="text-xs">Available</SelectItem>
                                                            <SelectItem value="reserved" className="text-xs">Reserved</SelectItem>
                                                            <SelectItem value="rented" className="text-xs">Rented</SelectItem>
                                                            <SelectItem value="maintenance" className="text-xs">Maintenance</SelectItem>
                                                            <SelectItem value="retired" className="text-xs">Retired</SelectItem>
                                                        </SelectContent>
                                                    </Select>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        ) : (
                            <div className="text-center py-12 bg-slate-50 rounded-2xl border-2 border-dashed border-slate-200">
                                <p className="text-slate-400 text-sm italic">No inventory units found for this variant.</p>
                            </div>
                        )}
                    </div>
                </div>

                {/* Sidebar Stats/Info */}
                <div className="space-y-6">
                    <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100">
                        <div className="flex items-center gap-2 mb-6 text-primary">
                            <Package className="w-5 h-5" />
                            <h2 className="text-lg font-bold text-slate-900 underline underline-offset-4 decoration-primary/30">Quick Stats</h2>
                        </div>

                        <div className="space-y-6">
                            <div className="flex items-center justify-between">
                                <div className="text-sm text-slate-500">Global Status</div>
                                {variant.is_active ? (
                                    <Badge className="bg-emerald-500/10 text-emerald-600 border-none px-3 font-bold flex gap-1 items-center">
                                        <CheckCircle2 className="w-3 h-3" /> Active
                                    </Badge>
                                ) : (
                                    <Badge className="bg-rose-500/10 text-rose-600 border-none px-3 font-bold flex gap-1 items-center">
                                        <AlertCircle className="w-3 h-3" /> Inactive
                                    </Badge>
                                )}
                            </div>

                            <div className="flex items-center justify-between">
                                <div className="text-sm text-slate-500">Total Stock</div>
                                <div className="text-xl font-bold text-slate-900">{variant.units.length} units</div>
                            </div>

                            <div className="flex items-center justify-between pt-4 border-t border-slate-50">
                                <div className="text-sm text-slate-500">Available</div>
                                <div className="text-lg font-bold text-emerald-600">
                                    {variant.units.filter(u => u.status === 'available').length}
                                </div>
                            </div>

                            <div className="flex items-center justify-between pt-2">
                                <div className="text-sm text-slate-500">Currently Rented</div>
                                <div className="text-lg font-bold text-blue-600">
                                    {variant.units.filter(u => u.status === 'rented').length}
                                </div>
                            </div>

                            <div className="pt-6 border-t border-slate-50">
                                <div className="flex items-center gap-2 mb-2 text-slate-400">
                                    <Calendar className="w-3 h-3" />
                                    <span className="text-[10px] uppercase font-bold tracking-widest">Added On</span>
                                </div>
                                <div className="text-sm font-medium text-slate-700">
                                    {new Date(variant.created_at).toLocaleDateString('en-IN', {
                                        day: 'numeric',
                                        month: 'long',
                                        year: 'numeric'
                                    })}
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-primary/5 rounded-3xl p-8 border border-primary/10">
                        <div className="flex items-center gap-2 mb-4 text-primary">
                            <Hash className="w-5 h-5" />
                            <h2 className="text-lg font-bold text-primary underline underline-offset-4 decoration-primary/30">Variant ID</h2>
                        </div>
                        <div className="text-3xl font-black text-primary/40 leading-none">
                            #{variant.id.toString().padStart(4, '0')}
                        </div>
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
}
