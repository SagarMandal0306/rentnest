import React, { useState } from 'react';
import AdminLayout from '@/Layouts/AdminLayout';
import { Head, useForm, router } from '@inertiajs/react';
import { SimpleTable } from '@/Components/DataTable/SimpleTable';
import { Button } from '@/Components/ui/button';
import { Badge } from '@/Components/ui/badge';
import { Input } from '@/Components/ui/input';
import { Label } from '@/Components/ui/label';
import Modal from '@/Components/Modal';
import { Plus, Edit, X, ReceiptText } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/Components/ui/select";

import ConfirmAction from "@/Components/ConfirmAction";

export default function Index({ charges }) {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isDeleteOpen, setIsDeleteOpen] = useState(false);
    const [chargeToDelete, setChargeToDelete] = useState(null);
    const [editingCharge, setEditingCharge] = useState(null);

    const { data, setData, post, put, delete: destroy, processing, errors, reset, clearErrors } = useForm({
        title: '',
        code: '',
        type: 'addon',
        price_type: 'fixed',
        price: 0,
        is_default: false,
        is_active: true,
    });

    const columns = [
        {
            accessorKey: "Sr no",
            header: "Sr no",
            cell: ({ row }) => <div className="font-semibold text-slate-900">{row.index + 1}</div>,
        },
        {
            accessorKey: "title",
            header: "Title",
            cell: ({ row }) => <div className="font-semibold text-slate-900">{row.getValue("title")}</div>,
        },
        {
            accessorKey: "code",
            header: "Code",
            cell: ({ row }) => <div className="text-slate-500 font-mono text-xs">{row.getValue("code")}</div>,
        },
        {
            accessorKey: "type",
            header: "Type",
            cell: ({ row }) => {
                const type = row.getValue("type");
                return (
                    <Badge variant="outline" className="capitalize rounded-lg">
                        {type}
                    </Badge>
                );
            },
        },
        {
            accessorKey: "price",
            header: "Price",
            cell: ({ row }) => {
                const price = row.getValue("price");
                const priceType = row.original.price_type;
                return (
                    <div className="font-semibold text-slate-900">
                        ₹{price} <span className="text-xs text-slate-400 font-normal">({priceType})</span>
                    </div>
                );
            },
        },{
            accessorKey:"min_unit",
            header:"Min Unit",
            cell: ({ row }) => {
                const minUnit = row.getValue("min_unit");
                return (
                    <div className="text-slate-500 font-mono text-xs">
                        {minUnit}
                    </div>
                );
            },
        },
        {
            accessorKey: "is_default",
            header: "Default",
            cell: ({ row }) => {
                const isDefault = row.getValue("is_default");
                return (
                    <Badge variant={isDefault ? 'default' : 'secondary'} className="rounded-lg">
                        {isDefault ? 'Yes' : 'No'}
                    </Badge>
                );
            },
        },
        {
            accessorKey: "is_active",
            header: "Status",
            cell: ({ row }) => {
                const isActive = row.getValue("is_active");
                return (
                    <Badge variant={isActive ? 'default' : 'secondary'} className="rounded-lg">
                        {isActive ? 'Active' : 'Inactive'}
                    </Badge>
                );
            },
        },
    ];

    const openCreateModal = () => {
        setEditingCharge(null);
        reset();
        clearErrors();
        setIsModalOpen(true);
    };

    const openEditModal = (charge) => {
        setEditingCharge(charge);
        setData({
            title: charge.title,
            code: charge.code,
            type: charge.type,
            price_type: charge.price_type,
            price: charge.price,
            is_default: charge.is_default,
            is_active: charge.is_active,
        });
        clearErrors();
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setIsModalOpen(false);
        reset();
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const url = editingCharge
            ? route('admin.rental_charges.update', editingCharge.id)
            : route('admin.rental_charges.store');

        if (editingCharge) {
            put(url, {
                onSuccess: () => closeModal(),
            });
        } else {
            post(url, {
                onSuccess: () => closeModal(),
            });
        }
    };

    const handleDelete = (id) => {
        setChargeToDelete(id);
        setIsDeleteOpen(true);
    };

    const confirmDelete = () => {
        if (chargeToDelete) {
            destroy(route('admin.rental_charges.destroy', chargeToDelete), {
                onFinish: () => {
                    setIsDeleteOpen(false);
                    setChargeToDelete(null);
                },
            });
        }
    };

    return (
        <AdminLayout title="Rental Charges">
            <Head title="Rental Charges" />

            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-slate-900">Rental Charges</h1>
                    <p className="text-slate-500 text-sm">Manage extra charges like installation, fees, or addons.</p>
                </div>
                <Button
                    onClick={openCreateModal}
                    className="rounded-xl bg-primary hover:bg-primary/90 shadow-lg shadow-primary/20 flex items-center gap-2"
                >
                    <Plus className="w-4 h-4" />
                    Add Charge
                </Button>
            </div>

            <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100">
                <SimpleTable
                    columns={columns}
                    data={charges}
                    filterColumn="title"
                    searchPlaceholder="Search charges..."
                    onEdit={openEditModal}
                    onDelete={(row) => handleDelete(row.id)}
                />
            </div>

            {/* CRUD Modal */}
            <Modal show={isModalOpen} onClose={closeModal} maxWidth="md">
                <div className="p-6">
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-xl font-bold text-slate-900">
                            {editingCharge ? 'Edit Charge' : 'Add New Charge'}
                        </h2>
                        <button onClick={closeModal} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
                            <X className="w-5 h-5 text-slate-500" />
                        </button>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="title">Title</Label>
                            <Input
                                id="title"
                                value={data.title}
                                onChange={e => setData('title', e.target.value)}
                                placeholder="e.g. Installation Fee"
                                className="rounded-xl"
                            />
                            {errors.title && <p className="text-xs text-rose-500 mt-1">{errors.title}</p>}
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="code">Code</Label>
                            <Input
                                id="code"
                                value={data.code}
                                onChange={e => setData('code', e.target.value)}
                                placeholder="e.g. INSTALL_FEE"
                                className="rounded-xl"
                            />
                            {errors.code && <p className="text-xs text-rose-500 mt-1">{errors.code}</p>}
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label htmlFor="type">Type</Label>
                                <Select value={data.type} onValueChange={value => setData('type', value)}>
                                    <SelectTrigger className="rounded-xl">
                                        <SelectValue placeholder="Select type" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="addon">Addon</SelectItem>
                                        <SelectItem value="fee">Fee</SelectItem>
                                        <SelectItem value="mandatory">Mandatory</SelectItem>
                                        <SelectItem value="optional">Optional</SelectItem>
                                    </SelectContent>
                                </Select>
                                {errors.type && <p className="text-xs text-rose-500 mt-1">{errors.type}</p>}
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="price_type">Price Type</Label>
                                <Select value={data.price_type} onValueChange={value => setData('price_type', value)}>
                                    <SelectTrigger className="rounded-xl">
                                        <SelectValue placeholder="Select price type" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="fixed">Fixed</SelectItem>
                                        <SelectItem value="per_unit">Per Unit</SelectItem>
                                    </SelectContent>
                                </Select>
                                {errors.price_type && <p className="text-xs text-rose-500 mt-1">{errors.price_type}</p>}
                            </div>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="price">Price (₹)</Label>
                            <Input
                                id="price"
                                type="number"
                                step="0.01"
                                value={data.price}
                                onChange={e => setData('price', e.target.value)}
                                placeholder="e.g. 500"
                                className="rounded-xl"
                            />
                            {errors.price && <p className="text-xs text-rose-500 mt-1">{errors.price}</p>}
                        </div>
                         <div className="space-y-2">
                            <Label htmlFor="min_unit">Minum Unit </Label>
                            <Input
                                id="min_unit"
                                type="number"
                                step="0.01"
                                value={data.min_unit}
                                onChange={e => setData('min_unit', e.target.value)}
                                placeholder="e.g. 1"
                                className="rounded-xl"
                            />
                            {errors.min_unit && <p className="text-xs text-rose-500 mt-1">{errors.min_unit}</p>}
                        </div>

                        <div className="flex flex-col gap-3 pt-2">
                            <div className="flex items-center gap-2">
                                <input
                                    type="checkbox"
                                    id="is_default"
                                    checked={data.is_default}
                                    onChange={e => setData('is_default', e.target.checked)}
                                    className="w-4 h-4 text-primary rounded border-slate-300 focus:ring-primary"
                                />
                                <Label htmlFor="is_default" className="cursor-pointer font-medium text-slate-700">Apply by default to all rentals</Label>
                            </div>

                            <div className="flex items-center gap-2">
                                <input
                                    type="checkbox"
                                    id="is_active"
                                    checked={data.is_active}
                                    onChange={e => setData('is_active', e.target.checked)}
                                    className="w-4 h-4 text-primary rounded border-slate-300 focus:ring-primary"
                                />
                                <Label htmlFor="is_active" className="cursor-pointer font-medium text-slate-700">Active and visible</Label>
                            </div>
                        </div>

                        <div className="flex gap-3 pt-4">
                            <Button
                                type="button"
                                variant="outline"
                                onClick={closeModal}
                                className="flex-1 rounded-xl h-11"
                            >
                                Cancel
                            </Button>
                            <Button
                                type="submit"
                                disabled={processing}
                                className="flex-1 rounded-xl h-11 bg-primary hover:bg-primary/90"
                            >
                                {processing ? 'Processing...' : (editingCharge ? 'Update Charge' : 'Create Charge')}
                            </Button>
                        </div>
                    </form>
                </div>
            </Modal>

            <ConfirmAction
                open={isDeleteOpen}
                onOpenChange={setIsDeleteOpen}
                onConfirm={confirmDelete}
                title="Delete Rental Charge?"
                description="This will permanently delete this charge definition. This action cannot be undone."
                confirmText="Delete Charge"
            />
        </AdminLayout>
    );
}