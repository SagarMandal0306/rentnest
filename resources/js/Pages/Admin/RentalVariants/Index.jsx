import React from 'react';
import AdminLayout from '@/Layouts/AdminLayout';
import { Head, Link } from '@inertiajs/react';
import { DataTable } from '@/Components/DataTable/DataTable';
import { Button } from '@/Components/ui/button';
import { Badge } from '@/Components/ui/badge';
import { Plus } from 'lucide-react';
import ConfirmAction from "@/Components/ConfirmAction";
import { router } from '@inertiajs/react';

export default function Index({ variants, filters }) {
    const [isDeleteOpen, setIsDeleteOpen] = React.useState(false);
    const [variantToDelete, setVariantToDelete] = React.useState(null);

    const columns = [
        {
            accessorKey: "id",
            header: "Sr No",
            cell : ({row}) => <div className="font-medium">{row.index+1}</div>
        },
        {
            accessorKey: "rental_product.name",
            header: "Product",
            cell: ({ row }) => <div className="font-medium">{row.original.rental_product?.name}</div>,
        },
        {
            accessorKey: "name",
            header: "Variant Name",
            cell: ({ row }) => <div className="font-semibold text-slate-900">{row.getValue("name")}</div>,
        },
        {
            accessorKey: "units_count",
            header: "Stock",
            cell: ({ row }) => {
                const total = row.original.units_count || 0;
                const rented = row.original.units?.filter(u => u.status === 'rented').length || 0;
                return (
                    <div className="flex flex-col gap-1">
                        <Badge variant="outline" className="rounded-lg w-fit shadow-none border-slate-200">
                            {total} units
                        </Badge>
                        {rented > 0 && (
                            <Badge className="bg-blue-50 text-blue-600 border-blue-100 rounded-lg w-fit text-[10px] shadow-none py-0 px-2 h-4">
                                {rented} Rented
                            </Badge>
                        )}
                    </div>
                );
            },
        },
        {
            accessorKey: "packages",
            header: "Packages",
            cell: ({ row }) => (
                <div className="flex flex-wrap gap-1">
                    {row.original.packages?.length > 0 ? (
                        row.original.packages.map((pkg) => (
                            <Badge key={pkg.id} variant="outline" className="text-[10px] px-1.5 py-0">
                                {pkg.duration_months}m: ₹{pkg.monthly_price}
                            </Badge>
                        ))
                    ) : (
                        <span className="text-xs text-slate-400">No packages</span>
                    )}
                </div>
            ),
        },
        {
            accessorKey: "is_active",
            header: "Status",
            cell: ({ row }) => {
                const isActive = row.getValue("is_active");
                return (
                    <Badge variant={isActive ? 'success' : 'secondary'} className="rounded-lg">
                        {isActive ? 'Active' : 'Inactive'}
                    </Badge>
                );
            },
        },
    ];

    const handleDelete = (variant) => {
        setVariantToDelete(variant.id);
        setIsDeleteOpen(true);
    };

    const confirmDelete = () => {
        if (variantToDelete) {
            router.delete(route('admin.rental_variants.destroy', variantToDelete), {
                onFinish: () => {
                    setIsDeleteOpen(false);
                    setVariantToDelete(null);
                },
            });
        }
    };

    return (
        <AdminLayout title="Rental Variants">
            <Head title="Rental Variants" />

            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-slate-900">Rental Variants</h1>
                    <p className="text-slate-500 text-sm">Manage product variants and their rental packages.</p>
                </div>
                <Link href={route('admin.rental_variants.create')}>
                    <Button
                        className="rounded-xl bg-primary hover:bg-primary/90 shadow-lg shadow-primary/20 flex items-center gap-2"
                    >
                        <Plus className="w-4 h-4" />
                        Add Variant
                    </Button>
                </Link>
            </div>

            <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100">
                <DataTable
                    columns={columns}
                    data={variants.data}
                    pagination={variants}
                    filterColumn="name"
                    searchPlaceholder="Search variants..."
                    onView={(variant) => router.get(route('admin.rental_variants.show', variant.id))}
                    onEdit={(variant) => router.get(route('admin.rental_variants.edit', variant.id))}
                    onDelete={handleDelete}
                />
            </div>

            <ConfirmAction
                open={isDeleteOpen}
                onOpenChange={setIsDeleteOpen}
                onConfirm={confirmDelete}
                title="Delete Variant?"
                description="This will permanently delete the variant and all its associated rental packages. This action cannot be undone."
                confirmText="Delete Variant"
            />
        </AdminLayout>
    );
}
