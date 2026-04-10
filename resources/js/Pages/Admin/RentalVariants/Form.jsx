import React, { useEffect } from 'react';
import AdminLayout from '@/Layouts/AdminLayout';
import { Head, useForm, Link } from '@inertiajs/react';
import { Button } from '@/Components/ui/button';
import { Input } from '@/Components/ui/input';
import { Label } from '@/Components/ui/label';
import { Badge } from '@/Components/ui/badge';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/Components/ui/select";
import { Plus, Trash2, ArrowLeft, Package, Clock, IndianRupee, ShieldCheck, Minus } from 'lucide-react';

export default function Form({ variant = null, products = [] }) {
    const isEditing = !!variant;

    const { data, setData, post, put, processing, errors, reset } = useForm({
        rental_product_id: variant?.rental_product_id?.toString() || '',
        name: variant?.name || '',
        is_active: variant?.is_active ?? true,
        packages: variant?.packages?.length
            ? variant.packages.map(p => ({
                id: p.id,
                duration_months: p.duration_months,
                monthly_price: p.monthly_price,
                security_deposit: p.security_deposit,
                maintenance_charge: p.maintenance_charge || 'Free',
                installation_charge: p.installation_charge || 'Free',
                delivery_charge: p.delivery_charge || 'Free',
            }))
            : [{
                duration_months: '',
                monthly_price: '',
                security_deposit: '',
                maintenance_charge: 'Free',
                installation_charge: 'Free',
                delivery_charge: 'Free',
            }],
        units: variant?.units?.length
            ? variant.units.map(u => ({
                id: u.id,
                serial_number: u.serial_number,
                brand: u.brand || '',
                model_number: u.model_number || '',
                condition: u.condition,
                status: u.status,
                purchase_date: u.purchase_date || '',
                purchase_cost: u.purchase_cost || '',
            }))
            : []
    });

    const addPackageRow = () => {
        setData('packages', [
            ...data.packages,
            {
                duration_months: '',
                monthly_price: '',
                security_deposit: '',
                maintenance_charge: 'Free',
                installation_charge: 'Free',
                delivery_charge: 'Free'
            }
        ]);
    };

    const removePackageRow = (index) => {
        if (data.packages.length > 1) {
            const newPackages = [...data.packages];
            newPackages.splice(index, 1);
            setData('packages', newPackages);
        }
    };

    const handlePackageChange = (index, field, value) => {
        const newPackages = [...data.packages];
        newPackages[index][field] = value;
        setData('packages', newPackages);
    };

    const addUnitRow = () => {
        setData('units', [
            ...data.units,
            {
                serial_number: '',
                brand: '',
                model_number: '',
                condition: 'good',
                status: 'available',
                purchase_date: '',
                purchase_cost: ''
            }
        ]);
    };

    const removeUnitRow = (index) => {
        const newUnits = [...data.units];
        newUnits.splice(index, 1);
        setData('units', newUnits);
    };

    const handleUnitChange = (index, field, value) => {
        const newUnits = [...data.units];
        newUnits[index][field] = value;
        setData('units', newUnits);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (isEditing) {
            put(route('admin.rental_variants.update', variant.id));
        } else {
            post(route('admin.rental_variants.store'));
        }
    };

    return (
        <AdminLayout title={isEditing ? "Edit Variant" : "Create Variant"}>
            <Head title={isEditing ? "Edit Variant" : "Create Variant"} />

            <div className="flex items-center gap-4 mb-8">
                <Link href={route('admin.rental_variants.index')}>
                    <Button variant="outline" size="icon" className="rounded-full h-10 w-10">
                        <ArrowLeft className="w-4 h-4" />
                    </Button>
                </Link>
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-slate-900">
                        {isEditing ? 'Edit Variant' : 'Add New Variant'}
                    </h1>
                    <p className="text-slate-500 text-sm">Configure variant details, packages, and inventory units.</p>
                </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-8 max-w-5xl">
                {/* Variant Core Info */}
                <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100">
                    <div className="flex items-center gap-2 mb-6 text-primary">
                        <Package className="w-5 h-5" />
                        <h2 className="text-lg font-bold text-slate-900 underline underline-offset-4 decoration-primary/30">Basic Configuration</h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="space-y-2">
                            <Label htmlFor="product">Parent Product</Label>
                            <Select
                                value={data.rental_product_id}
                                onValueChange={(val) => setData('rental_product_id', val)}
                            >
                                <SelectTrigger className="rounded-xl h-11 border-slate-200">
                                    <SelectValue placeholder="Select a product" />
                                </SelectTrigger>
                                <SelectContent className="rounded-xl">
                                    {products.map(product => (
                                        <SelectItem key={product.id} value={product.id.toString()}>
                                            {product.name}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                            {errors.rental_product_id && <p className="text-xs text-rose-500 font-bold uppercase tracking-tighter mt-1">{errors.rental_product_id}</p>}
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="name">Variant Name</Label>
                            <Input
                                id="name"
                                value={data.name}
                                onChange={e => setData('name', e.target.value)}
                                placeholder="e.g. 1 Ton, 1.5 Ton, 250L Gold Edition"
                                className="rounded-xl h-11 border-slate-200"
                            />
                            {errors.name && <p className="text-[11px] font-bold text-rose-500 mt-1 uppercase tracking-tighter">Variant Name: {errors.name}</p>}
                        </div>

                        <div className="flex items-center gap-2 pt-2 col-span-full">
                            <input
                                type="checkbox"
                                id="is_active"
                                checked={data.is_active}
                                onChange={e => setData('is_active', e.target.checked)}
                                className="text-primary rounded-lg border-slate-300 focus:ring-primary h-5 w-5"
                            />
                            <Label htmlFor="is_active" className="text-sm font-medium text-slate-700 cursor-pointer">
                                Active and available for rent
                            </Label>
                        </div>
                    </div>
                </div>

                {/* Rental Packages Section */}
                <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100 overflow-hidden">
                    <div className="flex items-center justify-between mb-8">
                        <div className="flex items-center gap-2 text-primary">
                            <Clock className="w-5 h-5" />
                            <h2 className="text-lg font-bold text-slate-900 underline underline-offset-4 decoration-primary/30">Rental Packages</h2>
                        </div>
                        <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={addPackageRow}
                            className="rounded-xl border-primary text-primary hover:bg-primary/5 gap-2 h-9"
                        >
                            <Plus className="w-4 h-4" />
                            Add Duration
                        </Button>
                    </div>

                    <div className="space-y-6">
                        {data.packages.map((pkg, index) => (
                            <div key={index} className="relative group bg-slate-50/50 rounded-2xl p-6 border border-slate-100 transition-all hover:bg-slate-50 hover:border-slate-200">
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                    <div className="space-y-2">
                                        <div className="flex items-center gap-2 mb-1">
                                            <Label className="text-muted-foreground text-xs uppercase tracking-wider font-bold">Duration (Months)</Label>
                                        </div>
                                        <Input
                                            type="number"
                                            value={pkg.duration_months}
                                            onChange={e => handlePackageChange(index, 'duration_months', e.target.value)}
                                            placeholder="e.g. 3, 6, 12"
                                            className="rounded-xl h-11 bg-white border-slate-200"
                                        />
                                        {errors[`packages.${index}.duration_months`] && (
                                            <p className="text-[10px] font-bold text-rose-500 uppercase tracking-tighter mt-1">{errors[`packages.${index}.duration_months`]}</p>
                                        )}
                                    </div>

                                    <div className="space-y-2">
                                        <div className="flex items-center gap-2 mb-1">
                                            <Label className="text-muted-foreground text-xs uppercase tracking-wider font-bold">Monthly Price (₹)</Label>
                                        </div>
                                        <Input
                                            type="number"
                                            value={pkg.monthly_price}
                                            onChange={e => handlePackageChange(index, 'monthly_price', e.target.value)}
                                            placeholder="0.00"
                                            className="rounded-xl h-11 bg-white border-slate-200"
                                        />
                                        {errors[`packages.${index}.monthly_price`] && (
                                            <p className="text-[10px] font-bold text-rose-500 uppercase tracking-tighter mt-1">{errors[`packages.${index}.monthly_price`]}</p>
                                        )}
                                    </div>

                                    <div className="space-y-2">
                                        <div className="flex items-center gap-2 mb-1">
                                            <Label className="text-muted-foreground text-xs uppercase tracking-wider font-bold">Security Deposit (₹)</Label>
                                        </div>
                                        <div className="relative">
                                            <Input
                                                type="number"
                                                value={pkg.security_deposit}
                                                onChange={e => handlePackageChange(index, 'security_deposit', e.target.value)}
                                                placeholder="0.00"
                                                className="rounded-xl h-11 bg-white border-slate-200"
                                            />
                                            {data.packages.length > 1 && (
                                                <button
                                                    type="button"
                                                    onClick={() => removePackageRow(index)}
                                                    className="absolute -right-12 top-1.5 p-2 text-slate-300 hover:text-rose-500 transition-colors"
                                                    title="Remove package"
                                                >
                                                    <Trash2 className="w-5 h-5" />
                                                </button>
                                            )}
                                        </div>
                                        {errors[`packages.${index}.security_deposit`] && (
                                            <p className="text-[10px] font-bold text-rose-500 uppercase tracking-tighter mt-1">{errors[`packages.${index}.security_deposit`]}</p>
                                        )}
                                    </div>

                                    {/* Additional Charges */}
                                    <div className="col-span-full grid grid-cols-1 md:grid-cols-3 gap-6 pt-4 border-t border-slate-100 mt-2">
                                        {[
                                            { key: 'maintenance_charge', label: 'Maintenance' },
                                            { key: 'installation_charge', label: 'Installation' },
                                            { key: 'delivery_charge', label: 'Delivery' }
                                        ].map((charge) => (
                                            <div key={charge.key} className="space-y-2">
                                                <Label className="text-muted-foreground text-[10px] uppercase tracking-wider font-bold">{charge.label} Charge</Label>
                                                <div className="flex gap-2">
                                                    <Select
                                                        value={pkg[charge.key] === 'Free' ? 'Free' : 'Chargeable'}
                                                        onValueChange={(val) => {
                                                            const newValue = val === 'Free' ? 'Free' : '';
                                                            handlePackageChange(index, charge.key, newValue);
                                                        }}
                                                    >
                                                        <SelectTrigger className="rounded-xl h-11 bg-white border-slate-200 w-32">
                                                            <SelectValue />
                                                        </SelectTrigger>
                                                        <SelectContent className="rounded-xl">
                                                            <SelectItem value="Free">Free</SelectItem>
                                                            <SelectItem value="Chargeable">Chargeable</SelectItem>
                                                        </SelectContent>
                                                    </Select>

                                                    {pkg[charge.key] !== 'Free' && (
                                                        <div className="relative flex-1">
                                                            <Input
                                                                type="number"
                                                                value={pkg[charge.key]}
                                                                onChange={e => handlePackageChange(index, charge.key, e.target.value)}
                                                                placeholder="Amount"
                                                                className="rounded-xl h-11 bg-white border-slate-200 pl-8"
                                                            />
                                                            <IndianRupee className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                                                        </div>
                                                    )}
                                                </div>
                                                {errors[`packages.${index}.${charge.key}`] && (
                                                    <p className="text-[10px] font-bold text-rose-500 uppercase tracking-tighter mt-1">{errors[`packages.${index}.${charge.key}`]}</p>
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {errors.packages && typeof errors.packages === 'string' && (
                        <div className="mt-4 p-4 bg-rose-50 rounded-xl border border-rose-100">
                            <p className="text-sm text-rose-600 font-bold uppercase tracking-tighter">{errors.packages}</p>
                        </div>
                    )}
                </div>

                {/* Inventory Units Section */}
                <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100">
                    <div className="flex items-center justify-between mb-8">
                        <div className="flex items-center gap-2 text-primary">
                            <ShieldCheck className="w-5 h-5" />
                            <h2 className="text-lg font-bold text-slate-900 underline underline-offset-4 decoration-primary/30">Inventory Units</h2>
                        </div>
                        <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={addUnitRow}
                            className="rounded-xl border-primary text-primary hover:bg-primary/5 gap-2 h-9"
                        >
                            <Plus className="w-4 h-4" />
                            Add Unit
                        </Button>
                    </div>

                    {data.units.length > 0 ? (
                        <div className="space-y-4">
                            {data.units.map((unit, index) => (
                                <div key={index} className="grid grid-cols-1 md:grid-cols-5 gap-4 bg-slate-50/50 p-6 rounded-2xl border border-slate-100 relative">
                                    <div className="space-y-2">
                                        <Label className="text-[10px] font-bold uppercase text-slate-500">Serial #</Label>
                                        <Input
                                            value={unit.serial_number}
                                            onChange={e => handleUnitChange(index, 'serial_number', e.target.value)}
                                            placeholder="SN123..."
                                            className="rounded-xl h-10 bg-white"
                                        />
                                        {errors[`units.${index}.serial_number`] && <p className="text-[9px] font-bold text-rose-500 uppercase tracking-tighter mt-1">{errors[`units.${index}.serial_number`]}</p>}
                                    </div>
                                    <div className="space-y-2">
                                        <Label className="text-[10px] font-bold uppercase text-slate-500">Brand</Label>
                                        <Input
                                            value={unit.brand}
                                            onChange={e => handleUnitChange(index, 'brand', e.target.value)}
                                            placeholder="LG, Voltas..."
                                            className="rounded-xl h-10 bg-white"
                                        />
                                        {errors[`units.${index}.brand`] && <p className="text-[9px] font-bold text-rose-500 uppercase tracking-tighter mt-1">{errors[`units.${index}.brand`]}</p>}
                                    </div>
                                    <div className="space-y-2">
                                        <Label className="text-[10px] font-bold uppercase text-slate-500">Condition</Label>
                                        <Select
                                            value={unit.condition}
                                            onValueChange={(val) => handleUnitChange(index, 'condition', val)}
                                        >
                                            <SelectTrigger className="rounded-xl h-10 bg-white">
                                                <SelectValue />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="new">New</SelectItem>
                                                <SelectItem value="good">Good</SelectItem>
                                                <SelectItem value="needs_service">Needs Service</SelectItem>
                                                <SelectItem value="damaged">Damaged</SelectItem>
                                            </SelectContent>
                                        </Select>
                                        {errors[`units.${index}.condition`] && <p className="text-[9px] font-bold text-rose-500 uppercase tracking-tighter mt-1">{errors[`units.${index}.condition`]}</p>}
                                    </div>
                                    <div className="space-y-2">
                                        <Label className="text-[10px] font-bold uppercase text-slate-500">Status</Label>
                                        <Select
                                            value={unit.status}
                                            onValueChange={(val) => handleUnitChange(index, 'status', val)}
                                        >
                                            <SelectTrigger className="rounded-xl h-10 bg-white">
                                                <SelectValue />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="available">Available</SelectItem>
                                                <SelectItem value="reserved">Reserved</SelectItem>
                                                <SelectItem value="rented">Rented</SelectItem>
                                                <SelectItem value="maintenance">Maintenance</SelectItem>
                                                <SelectItem value="retired">Retired</SelectItem>
                                            </SelectContent>
                                        </Select>
                                        {errors[`units.${index}.status`] && <p className="text-[9px] font-bold text-rose-500 uppercase tracking-tighter mt-1">{errors[`units.${index}.status`]}</p>}
                                    </div>
                                    <div className="flex items-end justify-between gap-2">
                                        <div className="flex-1 space-y-2">
                                            <Label className="text-[10px] font-bold uppercase text-slate-500">Purchased (₹)</Label>
                                            <Input
                                                type="number"
                                                value={unit.purchase_cost}
                                                onChange={e => handleUnitChange(index, 'purchase_cost', e.target.value)}
                                                className="rounded-xl h-10 bg-white"
                                            />
                                            {errors[`units.${index}.purchase_cost`] && <p className="text-[9px] font-bold text-rose-500 uppercase tracking-tighter mt-1">{errors[`units.${index}.purchase_cost`]}</p>}
                                        </div>
                                        <Button
                                            type="button"
                                            variant="ghost"
                                            size="icon"
                                            onClick={() => removeUnitRow(index)}
                                            className="text-slate-300 hover:text-rose-500 h-10 w-10 shrink-0"
                                        >
                                            <Trash2 className="w-5 h-5" />
                                        </Button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-12 border-2 border-dashed border-slate-100 rounded-3xl">
                            <ShieldCheck className="w-12 h-12 text-slate-200 mx-auto mb-4" />
                            <p className="text-slate-500 text-sm mb-4">No inventory units added for this variant yet.</p>
                            <Button
                                type="button"
                                variant="outline"
                                size="sm"
                                onClick={addUnitRow}
                                className="rounded-xl gap-2"
                            >
                                <Plus className="w-4 h-4" />
                                Add First Unit
                            </Button>
                        </div>
                    )}
                </div>

                <div className="flex items-center justify-end gap-4 pb-12">
                    <Link href={route('admin.rental_variants.index')}>
                        <Button type="button" variant="ghost" className="rounded-xl px-8 h-12 text-slate-500 hover:text-slate-700">
                            Cancel
                        </Button>
                    </Link>
                    <Button
                        type="submit"
                        disabled={processing}
                        className="rounded-xl px-10 h-12 bg-primary hover:bg-primary/90 shadow-lg shadow-primary/20"
                    >
                        {processing ? 'Processing...' : (isEditing ? 'Update Variant' : 'Save Variant')}
                    </Button>
                </div>
            </form>
        </AdminLayout>
    );
}

function MinusIcon({ className }) {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
            <path d="M5 12h14" />
        </svg>
    )
}
