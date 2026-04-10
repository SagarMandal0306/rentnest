import React, { useState } from 'react';
import AdminLayout from '@/Layouts/AdminLayout';
import { Head, useForm, router } from '@inertiajs/react';
import { SimpleTable } from '@/Components/DataTable/SimpleTable';
import { Button } from '@/Components/ui/button';
import { Badge } from '@/Components/ui/badge';
import { Input } from '@/Components/ui/input';
import { Label } from '@/Components/ui/label';
import Modal from '@/Components/Modal';
import { Plus, Edit, Image as ImageIcon, X } from 'lucide-react';

import ConfirmAction from "@/Components/ConfirmAction";

export default function Index({ categories }) {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isDeleteOpen, setIsDeleteOpen] = useState(false);
    const [categoryToDelete, setCategoryToDelete] = useState(null);
    const [editingCategory, setEditingCategory] = useState(null);
    const [imagePreview, setImagePreview] = useState(null);

    const { data, setData, post, delete: destroy, processing, errors, reset, clearErrors } = useForm({
        name: '',
        image: null,
        is_active: true,
        _method: 'POST',
    });

    const columns = [
        {
            accessorKey: "Sr no",
            header: "Sr no",
            cell: ({ row }) => <div className="font-semibold text-slate-900">{row.index + 1}</div>,
        },
        {
            accessorKey: "image",
            header: "Image",
            cell: ({ row }) => (
                <div className="w-12 h-12 rounded-lg bg-slate-100 overflow-hidden flex items-center justify-center border border-slate-200">
                    {row.original.image ? (
                        <img
                            src={`/storage/${row.original.image}`}
                            alt={row.original.name}
                            className="w-full h-full object-cover"
                        />
                    ) : (
                        <ImageIcon className="w-6 h-6 text-slate-400" />
                    )}
                </div>
            ),
        },
        {
            accessorKey: "name",
            header: "Category Name",
            cell: ({ row }) => <div className="font-semibold text-slate-900">{row.getValue("name")}</div>,
        },
        {
            accessorKey: "slug",
            header: "Slug",
            cell: ({ row }) => <div className="text-slate-500 font-mono text-xs">{row.getValue("slug")}</div>,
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
        setEditingCategory(null);
        setImagePreview(null);
        reset();
        setData('_method', 'POST');
        clearErrors();
        setIsModalOpen(true);
    };

    const openEditModal = (category) => {
        setEditingCategory(category);
        setImagePreview(category.image ? `/storage/${category.image}` : null);
        setData({
            name: category.name,
            is_active: category.is_active,
            image: null,
            _method: 'PUT',
        });
        clearErrors();
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setIsModalOpen(false);
        reset();
        setImagePreview(null);
    };

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setData('image', file);
            const reader = new FileReader();
            reader.onloadend = () => {
                setImagePreview(reader.result);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const url = editingCategory
            ? route('admin.rentals_category.update', editingCategory.id)
            : route('admin.rentals_category.store');

        post(url, {
            forceFormData: true,
            onSuccess: () => closeModal(),
        });
    };

    const handleDelete = (id) => {
        setCategoryToDelete(id);
        setIsDeleteOpen(true);
    };

    const confirmDelete = () => {
        if (categoryToDelete) {
            destroy(route('admin.rentals_category.destroy', categoryToDelete), {
                onFinish: () => {
                    setIsDeleteOpen(false);
                    setCategoryToDelete(null);
                },
            });
        }
    };

    return (
        <AdminLayout title="Rental Categories">
            <Head title="Rental Categories" />

            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-slate-900">Rental Categories</h1>
                    <p className="text-slate-500 text-sm">Manage categories and products available for rent.</p>
                </div>
                <Button
                    onClick={openCreateModal}
                    className="rounded-xl bg-primary hover:bg-primary/90 shadow-lg shadow-primary/20 flex items-center gap-2"
                >
                    <Plus className="w-4 h-4" />
                    Add Category
                </Button>
            </div>

            <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100">
                <SimpleTable
                    columns={columns}
                    data={categories}
                    filterColumn="name"
                    searchPlaceholder="Search categories..."
                    onEdit={openEditModal}
                    onDelete={(row) => handleDelete(row.id)}
                />
            </div>

            {/* CRUD Modal */}
            <Modal show={isModalOpen} onClose={closeModal} maxWidth="md">
                <div className="p-6">
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-xl font-bold text-slate-900">
                            {editingCategory ? 'Edit Category' : 'Add New Category'}
                        </h2>
                        <button onClick={closeModal} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
                            <X className="w-5 h-5 text-slate-500" />
                        </button>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="space-y-2">
                            <Label htmlFor="name">Category Name</Label>
                            <Input
                                id="name"
                                value={data.name}
                                onChange={e => setData('name', e.target.value)}
                                placeholder="e.g. Split AC, Refrigerator"
                                className="rounded-xl"
                            />
                            {errors.name && <p className="text-xs text-rose-500 mt-1">{errors.name}</p>}
                        </div>

                        <div className="space-y-3">
                            <Label>Category Image</Label>
                            <div className="flex items-center justify-center w-full">
                                <label className="flex flex-col items-center justify-center w-full h-40 border-2 border-dashed border-slate-200 rounded-2xl cursor-pointer hover:bg-slate-50 transition-colors relative overflow-hidden group">
                                    {imagePreview ? (
                                        <div className="relative w-full h-full">
                                            <img src={imagePreview} className="w-full h-full object-contain p-4" alt="Preview" />
                                            <div className="absolute inset-0 bg-slate-900/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                                <ImageIcon className="w-8 h-8 text-white" />
                                            </div>
                                        </div>
                                    ) : (
                                        <div className="flex flex-col items-center justify-center pt-5 pb-6">
                                            <ImageIcon className="w-8 h-8 text-slate-400 mb-3" />
                                            <p className="text-xs text-slate-500 font-medium tracking-tight">Click to upload image</p>
                                        </div>
                                    )}
                                    <input type="file" className="hidden" onChange={handleImageChange} accept="image/*" />
                                </label>
                            </div>
                            {errors.image && <p className="text-xs text-rose-500 mt-1">{errors.image}</p>}
                        </div>

                        <div className="flex items-center gap-2">
                            <input
                                type="checkbox"
                                id="is_active"
                                checked={data.is_active}
                                onChange={e => setData('is_active', e.target.checked)}
                                className="w-4 h-4 text-primary rounded border-slate-300 focus:ring-primary"
                            />
                            <Label htmlFor="is_active" className="cursor-pointer">Active and visible to customers</Label>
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
                                {processing ? 'Processing...' : (editingCategory ? 'Update Category' : 'Create Category')}
                            </Button>
                        </div>
                    </form>
                </div>
            </Modal>

            <ConfirmAction
                open={isDeleteOpen}
                onOpenChange={setIsDeleteOpen}
                onConfirm={confirmDelete}
                title="Delete Category?"
                description="This will permanently delete the category and all associated data. This action cannot be undone."
                confirmText="Delete Category"
            />
        </AdminLayout>
    );
}
