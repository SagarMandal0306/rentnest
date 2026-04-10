import AdminLayout from "@/Layouts/AdminLayout";
import { Head, Link } from "@inertiajs/react";
import { DataTable } from "@/Components/DataTable/DataTable";
import { Badge } from "@/Components/ui/badge";
import { Button } from "@/Components/ui/button";
import { MoreHorizontal, ArrowUpDown, Eye, Clock, CheckCircle2, XCircle, AlertCircle } from "lucide-react";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/Components/ui/dropdown-menu";

export default function Index({ tickets }) {
    const getStatusStyles = (status) => {
        const styles = {
            pending: "bg-amber-50 text-amber-700 border-amber-100",
            approved: "bg-blue-50 text-blue-700 border-blue-100",
            rejected: "bg-rose-50 text-rose-700 border-rose-100",
            in_progress: "bg-primary/10 text-primary border-primary/10",
            resolved: "bg-emerald-50 text-emerald-700 border-emerald-100",
        };
        return styles[status.toLowerCase()] || "bg-slate-100 text-slate-600 border-slate-200";
    };

    const columns = [
        {
            accessorKey: "index",
            header: "Sr No",
            cell: ({ row }) => <div className="font-medium text-slate-900">{row.index + 1}</div>,
        },
        {
            accessorKey: "ticket_no",
            header: ({ column }) => {
                return (
                    <Button
                        variant="ghost"
                        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
                        className="-ml-4 h-8 text-slate-500 font-semibold hover:bg-transparent"
                    >
                        Ticket No
                        <ArrowUpDown className="ml-2 h-4 w-4" />
                    </Button>
                )
            },
            cell: ({ row }) => <div className="font-bold text-slate-900">{row.getValue("ticket_no")}</div>,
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
            accessorKey: "inventory_unit",
            header: "Unit",
            cell: ({ row }) => (
                <div className="max-w-[150px] truncate">
                    <div className="font-medium text-slate-900">
                        {row.original.inventory_unit?.model_number || 'N/A'}
                    </div>
                    <div className="text-xs text-slate-500">
                        S/N: {row.original.inventory_unit?.serial_number || 'N/A'}
                    </div>
                </div>
            ),
        },
        {
            accessorKey: "problem_description",
            header: "Description",
            cell: ({ row }) => (
                <div className="max-w-[250px] truncate text-sm text-slate-600">
                    {row.getValue("problem_description")}
                </div>
            ),
        },
        {
            accessorKey: "status",
            header: "Status",
            cell: ({ row }) => {
                const status = row.getValue("status");
                return (
                    <Badge className={`capitalize rounded-lg px-2.5 py-0.5 border shadow-none ${getStatusStyles(status)}`}>
                        {status.replace('_', ' ')}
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
                        <DropdownMenuContent align="end" className="rounded-xl">
                            <DropdownMenuLabel>Actions</DropdownMenuLabel>
                            <DropdownMenuItem asChild>
                                <Link href={route('admin.maintenance_tickets.show', row.original.id)} className="cursor-pointer flex items-center gap-2">
                                    <Eye className="w-4 h-4" />
                                    View Details
                                </Link>
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem className="cursor-pointer">Update Status</DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                )
            },
        },
    ];

    return (
        <AdminLayout title="Maintenance Tickets">
            <Head title="Admin | Maintenance" />

            <div className="flex items-center justify-between mb-6">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-slate-900">Maintenance Tickets</h1>
                    <p className="text-slate-500 text-sm">Manage and track customer maintenance requests.</p>
                </div>
            </div>

            <DataTable
                columns={columns}
                data={tickets.items}
                pagination={tickets.pagination}
                filterColumn="ticket_no"
            />
        </AdminLayout>
    );
}
