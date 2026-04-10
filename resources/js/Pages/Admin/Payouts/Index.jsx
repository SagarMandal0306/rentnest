import AdminLayout from "@/Layouts/AdminLayout";
import { Head, Link } from "@inertiajs/react";
import { DataTable } from "@/Components/DataTable/DataTable";
import { Badge } from "@/Components/ui/badge";
import { Button } from "@/Components/ui/button";
import { ArrowUpDown, Eye, Search, X, CheckCircle2 } from "lucide-react";
import { Input } from "@/Components/ui/input";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/Components/ui/select";
import { router } from "@inertiajs/react";
import React from "react";
import { useDebounce } from "@/hooks/useDebounce";
import { useToast } from "@/hooks/use-toast";

export default function Index({ payouts, filters }) {
    const { toast } = useToast();
    const [searchQuery, setSearchQuery] = React.useState(filters.filter?.user_name || filters.filter?.order_no || "");
    const [statusFilter, setStatusFilter] = React.useState(filters.filter?.status || "all");
    const [searchType, setSearchType] = React.useState(filters.filter?.order_no ? "order_no" : "user_name");

    const debouncedSearch = useDebounce(searchQuery, 500);

    React.useEffect(() => {
        const params = { ...filters.filter };
        
        if (searchType === 'user_name') {
            params.user_name = debouncedSearch || undefined;
            delete params.order_no;
        } else {
            params.order_no = debouncedSearch || undefined;
            delete params.user_name;
        }

        if (statusFilter !== 'all') {
            params.status = statusFilter;
        } else {
            delete params.status;
        }

        router.get(route('admin.payouts.index'), {
            filter: params,
            sort: filters.sort,
            page: 1
        }, { preserveState: true, replace: true });
    }, [debouncedSearch, statusFilter, searchType]);

    const handleReset = () => {
        setSearchQuery("");
        setStatusFilter("all");
        router.get(route('admin.payouts.index'));
    };

    const handleMarkAsPaid = (id) => {
        if (confirm('Are you sure you want to mark this payout as paid?')) {
            router.patch(route('admin.payouts.update_status', id), {
                status: 'success'
            }, {
                onSuccess: () => {
                    toast({
                        title: "Success",
                        description: "Payout marked as paid successfully.",
                    });
                }
            });
        }
    };

    const columns = [
        {
            accessorKey: "id",
            header: "Sr No",
            cell: ({ row }) => <div className="font-medium text-slate-900">{row.index + 1}</div>,
        },
        {
            accessorKey: "order_no",
            header: "Order No",
            cell: ({ row }) => (
                <Link 
                    href={route('admin.orders.show', row.original.rental_order_id)}
                    className="font-bold text-indigo-600 hover:underline"
                >
                    #{row.original.order_no}
                </Link>
            ),
        },
        {
            accessorKey: "user.name",
            header: "Customer",
            cell: ({ row }) => (
                <div>
                    <div className="font-medium text-slate-900">{row.original.user?.name}</div>
                    <div className="text-[10px] text-slate-500">{row.original.user?.email}</div>
                </div>
            ),
        },
        {
            accessorKey: "amount",
            header: ({ column }) => (
                <Button
                    variant="ghost"
                    onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
                    className="-ml-4 h-8 text-slate-500 font-semibold hover:bg-transparent"
                >
                    Amount
                    <ArrowUpDown className="ml-2 h-4 w-4" />
                </Button>
            ),
            cell: ({ row }) => {
                const amount = parseFloat(row.getValue("amount"));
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
                const getStatusStyles = (s) => {
                    const styles = {
                        success: "bg-emerald-50 text-emerald-700 border-emerald-100",
                        pending: "bg-amber-50 text-amber-700 border-amber-100",
                        failed: "bg-rose-50 text-rose-700 border-rose-100",
                    };
                    return styles[s?.toLowerCase()] || "bg-slate-50 text-slate-600 border-slate-100";
                };

                return (
                    <Badge className={`capitalize rounded-lg px-2.5 py-0.5 border shadow-none ${getStatusStyles(status)}`}>
                        {status || 'Unknown'}
                    </Badge>
                );
            },
        },
        {
            accessorKey: "created_at",
            header: ({ column }) => (
                <Button
                    variant="ghost"
                    onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
                    className="-ml-4 h-8 text-slate-500 font-semibold hover:bg-transparent"
                >
                    Date
                    <ArrowUpDown className="ml-2 h-4 w-4" />
                </Button>
            ),
            cell: ({ row }) => (
                <div className="text-slate-500 text-xs">
                    {new Date(row.original.created_at).toLocaleDateString("en-IN", {
                        year: "numeric",
                        month: "short",
                        day: "2-digit",
                    })}
                </div>
            ),
        },
        {
            id: "actions",
            cell: ({ row }) => {
                return (
                    <div className="flex justify-end gap-2">
                        {row.original.status === 'pending' && (
                            <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => handleMarkAsPaid(row.original.id)}
                                className="h-9 w-9 rounded-xl hover:bg-emerald-50 hover:text-emerald-600 transition-all text-emerald-500"
                                title="Mark as Paid"
                            >
                                <CheckCircle2 className="w-4 h-4" />
                            </Button>
                        )}
                        <Button
                            variant="ghost"
                            size="icon"
                            asChild
                            className="h-9 w-9 rounded-xl hover:bg-slate-100 hover:text-indigo-600 transition-all"
                        >
                            <Link href={route('admin.payouts.show', row.original.id)}>
                                <Eye className="w-4 h-4" />
                            </Link>
                        </Button>
                    </div>
                )
            },
        },
    ];

    return (
        <AdminLayout title="Payouts | Management">
            <Head title="Admin | Payouts" />

            <div className="mb-8">
                <h1 className="text-2xl font-bold tracking-tight text-slate-900">Payout History</h1>
                <p className="text-slate-500 text-sm">Manage and track all refund payouts to customers.</p>
            </div>

            <div className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm mb-6">
                <div className="flex flex-col md:flex-row gap-4 items-end">
                    <div className="flex-1 space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Search Payout</label>
                        <div className="relative group">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-indigo-600 transition-colors" />
                            <Input
                                placeholder={`Search by ${searchType === 'user_name' ? 'customer name' : 'order number'}...`}
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="pl-10 h-11 bg-slate-50 border-slate-100 rounded-2xl focus:bg-white transition-all"
                            />
                        </div>
                    </div>

                    <div className="w-full md:w-48 space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Search By</label>
                        <Select value={searchType} onValueChange={setSearchType}>
                            <SelectTrigger className="h-11 bg-slate-50 border-slate-100 rounded-2xl">
                                <SelectValue placeholder="Search type" />
                            </SelectTrigger>
                            <SelectContent className="rounded-2xl">
                                <SelectItem value="user_name">Customer Name</SelectItem>
                                <SelectItem value="order_no">Order Number</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>

                    <div className="w-full md:w-48 space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Status</label>
                        <Select value={statusFilter} onValueChange={setStatusFilter}>
                            <SelectTrigger className="h-11 bg-slate-50 border-slate-100 rounded-2xl">
                                <SelectValue placeholder="Filter by status" />
                            </SelectTrigger>
                            <SelectContent className="rounded-2xl">
                                <SelectItem value="all">All Payouts</SelectItem>
                                <SelectItem value="success">Paid</SelectItem>
                                <SelectItem value="pending">Pending</SelectItem>
                                <SelectItem value="failed">Failed</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>

                    <Button 
                        variant="outline" 
                        onClick={handleReset}
                        className="h-11 px-6 rounded-2xl border-slate-200 text-slate-600 font-bold hover:bg-slate-50"
                    >
                        <X className="w-4 h-4 mr-2" />
                        Clear
                    </Button>
                </div>
            </div>

            <DataTable
                columns={columns}
                data={payouts.items}
                pagination={payouts.pagination}
            />
        </AdminLayout>
    );
}
