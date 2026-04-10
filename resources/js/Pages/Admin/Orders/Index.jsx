import AdminLayout from "@/Layouts/AdminLayout";
import { Head, Link, router } from "@inertiajs/react";
import { DataTable } from "@/Components/DataTable/DataTable";
import { Badge } from "@/Components/ui/badge";
import { Button } from "@/Components/ui/button";
import { MoreHorizontal, ArrowUpDown, Eye, CheckCircle2, Package, Truck, ShieldCheck, XCircle, AlertCircle } from "lucide-react";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/Components/ui/dropdown-menu";
import { useState } from "react";
import ConfirmAction from "@/Components/ConfirmAction";

export default function Index({ orders }) {
    const [confirmConfig, setConfirmConfig] = useState({
        open: false,
        title: "",
        description: "",
        onConfirm: () => { },
        variant: "default",
        confirmText: "Confirm"
    });

    const handleStatusUpdate = (orderId, newStatus) => {
        const statusLabels = {
            draft: 'Draft',
            approved: 'Approved',
            installed: 'Installed',
            active: 'Active',
            completed: 'Completed',
            rejected: 'Rejected',
            cancelled: 'Cancelled'
        };

        setConfirmConfig({
            open: true,
            title: `Update Status to ${statusLabels[newStatus]}?`,
            description: `Are you sure you want to transition this order to the "${statusLabels[newStatus]}" stage?`,
            confirmText: "Update Status",
            variant: newStatus === 'cancelled' || newStatus === 'rejected' ? "destructive" : "default",
            onConfirm: () => {
                router.patch(route('admin.orders.update_status', orderId), {
                    status: newStatus
                });
            }
        });
    };
    const columns = [
        {
            accessorKey: "id",
            header: "Sr No",
            cell: ({ row }) => <div className="font-medium text-slate-900">{row.index + 1}</div>,
        },
        {
            accessorKey: "order_no",
            header: ({ column }) => {
                return (
                    <Button
                        variant="ghost"
                     
                        className="-ml-4 h-8 text-slate-500 font-semibold hover:bg-transparent"
                    >
                        Order ID
                     
                    </Button>
                )
            },
            cell: ({ row }) => <div className="font-bold text-slate-900">#{row.getValue("order_no")}</div>,
        },
        {
            accessorKey: "user.name",
            header: "Customer",
            cell: ({ row }) => (
                <div>
                    <div className="font-medium text-slate-900">{row.original.user?.name}</div>
                    <div className="text-xs text-slate-500">{row.original.user?.email}</div>
                </div>
            ),
        },
        {
            accessorKey: "package.variant.name",
            header: "Product",
            cell: ({ row }) => (
                <div className="max-w-[200px] truncate">
                    <div className="font-medium text-slate-900">
                        {row.original.package?.variant?.rental_product?.name}
                    </div>
                    <div className="text-xs text-indigo-600 font-bold uppercase">
                        {row.original.package?.variant?.name}
                    </div>
                </div>
            ),
        },
        {
            accessorKey: "units",
            header: "Units",
            cell: ({ row }) => <div className="text-slate-600 font-bold">{row.getValue("units")}</div>,
        },
        {
            accessorKey: "total_amount",
            header: ({ column }) => {
                return (
                    <Button
                        variant="ghost"
                        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
                        className="-ml-4 h-8 text-slate-500 font-semibold hover:bg-transparent"
                    >
                        Amount
                        <ArrowUpDown className="ml-2 h-4 w-4" />
                    </Button>
                )
            },
            cell: ({ row }) => {
                const amount = parseFloat(row.getValue("total_amount"));
                const formatted = new Intl.NumberFormat("en-IN", {
                    style: "currency",
                    currency: "INR",
                    maximumFractionDigits: 0,
                }).format(amount);
                return <div className="font-black text-slate-900">{formatted}</div>;
            },
        },
        {
            accessorKey: "status",
            header: "Status",
            cell: ({ row }) => {
                const status = row.getValue("status");
                const getStatusStyles = (status) => {
                    const styles = {
                        draft: "bg-slate-100 text-slate-600 border-slate-200",
                        payment_completed: "bg-blue-50 text-blue-700 border-blue-100",
                        approved: "bg-emerald-50 text-emerald-700 border-emerald-100",
                        installed: "bg-cyan-50 text-cyan-700 border-cyan-100",
                        active: "bg-green-50 text-green-700 border-green-100",
                        completed: "bg-slate-50 text-slate-500 border-slate-100",
                        cancelled: "bg-rose-50 text-rose-700 border-rose-100",
                        rejected: "bg-orange-50 text-orange-700 border-orange-100",
                    };
                    return styles[status.toLowerCase()] || styles.draft;
                };

                return (
                    <Badge className={`capitalize rounded-lg px-2.5 py-0.5 border shadow-none ${getStatusStyles(status)}`}>
                        {status}
                    </Badge>
                );
            },
        },
        {
            accessorKey: "created_at",
            header: "Date",
            cell: ({ row }) => {
                const date = row.getValue("created_at")
                return (
                    <div className="text-slate-500 text-xs">
                        {new Date(date).toLocaleDateString("en-IN", {
                            year: "numeric",
                            month: "short",
                            day: "2-digit",
                        })}
                    </div>
                )
            },
        },
        {
            id: "actions",
            cell: ({ row }) => {
                return (
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button variant="ghost" className="h-8 w-8 p-0 hover:bg-slate-100 rounded-lg">
                                <span className="sr-only">Open menu</span>
                                <MoreHorizontal className="h-4 w-4" />
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="rounded-xl w-56">
                            <DropdownMenuLabel>Actions</DropdownMenuLabel>
                            <DropdownMenuItem asChild>
                                <Link href={route('admin.orders.show', row.original.id)} className="cursor-pointer flex items-center gap-2">
                                    <Eye className="w-4 h-4" />
                                    View Details
                                </Link>
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            
                            <DropdownMenuLabel className="text-xs text-slate-400 font-black uppercase tracking-widest pt-3 pb-1 px-2">Update Status</DropdownMenuLabel>
                            {[
                                { value: 'draft', label: 'Draft', color: 'text-slate-600' },
                                { value: 'approved', label: 'Approve Order', color: 'text-emerald-600' },
                                { value: 'installed', label: 'Mark as Installed', color: 'text-cyan-600' },
                                { value: 'active', label: 'Activate Order', color: 'text-green-600' },
                                { value: 'completed', label: 'Complete Order', color: 'text-slate-500' },
                            ].map((item) => (
                                <DropdownMenuItem
                                    key={item.value}
                                    className={`cursor-pointer font-bold text-xs ${item.color}`}
                                    onClick={() => handleStatusUpdate(row.original.id, item.value)}
                                    disabled={row.original.status.toLowerCase() === item.value}
                                >
                                    {item.label}
                                </DropdownMenuItem>
                            ))}
                            
                            <DropdownMenuSeparator />
                            <DropdownMenuItem 
                                className="cursor-pointer font-bold text-xs text-orange-600 focus:text-orange-600 focus:bg-orange-50"
                                onClick={() => handleStatusUpdate(row.original.id, 'rejected')}
                                disabled={row.original.status.toLowerCase() === 'rejected'}
                            >
                                Reject Order
                            </DropdownMenuItem>
                            <DropdownMenuItem 
                                className="cursor-pointer font-bold text-xs text-rose-600 focus:text-rose-600 focus:bg-rose-50"
                                onClick={() => handleStatusUpdate(row.original.id, 'cancelled')}
                                disabled={row.original.status.toLowerCase() === 'cancelled'}
                            >
                                Cancel Order
                            </DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                )
            },
        },
    ];

    return (
        <AdminLayout title="Bookings Management">
            <Head title="Admin | Bookings" />

            <div className="flex items-center justify-between mb-6">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-slate-900">Bookings</h1>
                    <p className="text-slate-500 text-sm">Manage rental orders and track their lifecycle.</p>
                </div>
            </div>

            <DataTable
                columns={columns}
                data={orders.items}
                pagination={orders.pagination}
                filterColumn="order_no"
            />

            <ConfirmAction
                open={confirmConfig.open}
                onOpenChange={(open) => setConfirmConfig(prev => ({ ...prev, open }))}
                title={confirmConfig.title}
                description={confirmConfig.description}
                onConfirm={confirmConfig.onConfirm}
                variant={confirmConfig.variant}
                confirmText={confirmConfig.confirmText}
            />
        </AdminLayout>
    );
}
