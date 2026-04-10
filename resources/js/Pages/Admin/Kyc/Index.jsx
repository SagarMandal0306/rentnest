import AdminLayout from "@/Layouts/AdminLayout";
import { Head, Link } from "@inertiajs/react";
import { DataTable } from "@/Components/DataTable/DataTable";
import { Badge } from "@/Components/ui/badge";
import { Button } from "@/Components/ui/button";
import {
    MoreHorizontal,
    Eye,
    CheckCircle2,
    XCircle,
    Clock,
    AlertCircle,
    FileText
} from "lucide-react";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/Components/ui/dropdown-menu";

export default function Index({ kycs }) {
    const columns = [
        {
            accessorKey: "Sr no",
            header: "Sr no",
            cell: ({ row }) => row.index + 1,
        },
        {
            accessorKey: "user.name",
            header: "User",
            cell: ({ row }) => {
                const user = row.original.user;
                return (
                    <div className="flex flex-col">
                        <div className="font-bold text-slate-900">{user.name}</div>
                        <div className="text-xs text-slate-500">{user.email}</div>
                    </div>
                );
            },
        },
        {
            accessorKey: "status",
            header: "Status",
            cell: ({ row }) => {
                const status = row.getValue("status");
                const configs = {
                    pending: { label: 'Pending', icon: Clock, className: "bg-amber-50 text-amber-700 border-amber-100" },
                    under_review: { label: 'Under Review', icon: AlertCircle, className: "bg-blue-50 text-blue-700 border-blue-100" },
                    approved: { label: 'Approved', icon: CheckCircle2, className: "bg-emerald-50 text-emerald-700 border-emerald-100" },
                    rejected: { label: 'Rejected', icon: XCircle, className: "bg-rose-50 text-rose-700 border-rose-100" },
                };
                const config = configs[status] || configs.pending;
                const Icon = config.icon;

                return (
                    <Badge variant="outline" className={`rounded-lg px-2.5 py-0.5 flex items-center gap-1.5 w-fit font-bold uppercase tracking-wider text-[10px] ${config.className}`}>
                        <Icon className="w-3 h-3" />
                        {config.label}
                    </Badge>
                );
            },
        },
        {
            accessorKey: "documents_count",
            header: "Documents",
            cell: ({ row }) => {
                const count = row.original.documents?.length || 0;
                return (
                    <div className="flex items-center gap-2 text-slate-600">
                        <FileText className="w-4 h-4 text-slate-400" />
                        <span className="font-medium text-sm">{count} Files</span>
                    </div>
                );
            },
        },
        {
            accessorKey: "created_at",
            header: "Submitted At",
            cell: ({ row }) => {
                const date = row.getValue("created_at")
                return (
                    <div className="text-slate-600 font-mono text-xs">
                        {new Date(date).toLocaleString("en-IN", {
                            year: "numeric",
                            month: "short",
                            day: "2-digit",
                            hour: "2-digit",
                            minute: "2-digit",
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
                        <DropdownMenuContent align="end" className="rounded-xl w-48 shadow-xl">
                            <DropdownMenuLabel>Actions</DropdownMenuLabel>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem asChild>
                                <Link href={route('admin.kyc.show', row.original.id)} className="cursor-pointer flex items-center gap-2">
                                    <Eye className="w-4 h-4" />
                                    Review Documents
                                </Link>
                            </DropdownMenuItem>
                            <DropdownMenuItem className="cursor-pointer flex items-center gap-2 text-emerald-600 focus:text-emerald-600 focus:bg-emerald-50">
                                <CheckCircle2 className="w-4 h-4" />
                                Quick Approve
                            </DropdownMenuItem>
                            <DropdownMenuItem className="cursor-pointer flex items-center gap-2 text-rose-600 focus:text-rose-600 focus:bg-rose-50">
                                <XCircle className="w-4 h-4" />
                                Quick Reject
                            </DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                )
            },
        },
    ];

    return (
        <AdminLayout>
            <Head title="KYC Management" />

            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-2xl font-black font-display tracking-tight text-slate-900">KYC Verification Requests</h1>
                    <p className="text-slate-500 text-sm mt-1">Review and manage user identity verification submissions.</p>
                </div>
            </div>

            <div className="bg-white rounded-[2rem] border border-slate-100 shadow-sm overflow-hidden">
                <DataTable
                    columns={columns}
                    data={kycs.items}
                    pagination={kycs.pagination}
                    filterColumn="user.name"
                />
            </div>
        </AdminLayout>
    );
}
