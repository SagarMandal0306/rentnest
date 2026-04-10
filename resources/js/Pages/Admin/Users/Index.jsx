import AdminLayout from "@/Layouts/AdminLayout";
import { Head, useForm, Link } from "@inertiajs/react";
import { DataTable } from "@/Components/DataTable/DataTable";
import { Badge } from "@/Components/ui/badge";
import { Button } from "@/Components/ui/button";
import { MoreHorizontal, ArrowUpDown, Plus, Pencil, Trash2, X, Eye } from "lucide-react";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/Components/ui/dropdown-menu";
import { useState } from "react";
import Modal from "@/Components/Modal";
import { Input } from "@/Components/ui/input";
import { Label } from "@/Components/ui/label";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/Components/ui/select";
import ConfirmAction from "@/Components/ConfirmAction";
import InputError from "@/Components/InputError";

export default function Index({ users }) {
    const [showModal, setShowModal] = useState(false);
    const [editingUser, setEditingUser] = useState(null);
    const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
    const [userToDelete, setUserToDelete] = useState(null);

    const { data, setData, post, patch, delete: destroy, processing, errors, reset, clearErrors } = useForm({
        name: "",
        email: "",
        phone: "",
        password: "",
        role: "user",
        is_active: true,
    });

    const openCreateModal = () => {
        setEditingUser(null);
        reset();
        clearErrors();
        setShowModal(true);
    };

    const openEditModal = (user) => {
        setEditingUser(user);
        setData({
            name: user.name,
            email: user.email,
            phone: user.phone || "",
            password: "",
            role: user.role,
            is_active: !!user.is_active,
        });
        clearErrors();
        setShowModal(true);
    };

    const closeModal = () => {
        setShowModal(false);
        reset();
    };

    const submit = (e) => {
        e.preventDefault();
        if (editingUser) {
            patch(route("admin.users.update", editingUser.id), {
                onSuccess: () => closeModal(),
            });
        } else {
            post(route("admin.users.store"), {
                onSuccess: () => closeModal(),
            });
        }
    };

    const openDeleteConfirm = (user) => {
        setUserToDelete(user);
        setShowDeleteConfirm(true);
    };

    const handleDelete = () => {
        destroy(route("admin.users.destroy", userToDelete.id), {
            onSuccess: () => setShowDeleteConfirm(false),
        });
    };

    const columns = [
        {
            accessorKey: "Sr no",
            header: "Sr no",
            cell: ({ row }) => row.index + 1,
        },
        {
            accessorKey: "name",
            header: ({ column }) => {
                return (
                    <Button
                        variant="ghost"
                        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
                        className="-ml-4 h-8 text-slate-500 font-semibold hover:bg-transparent"
                    >
                        Name
                        <ArrowUpDown className="ml-2 h-4 w-4" />
                    </Button>
                )
            },
            cell: ({ row }) => <div className="font-medium text-slate-900">{row.getValue("name")}</div>,
        },
        {
            accessorKey: "email",
            header: "Email",
            cell: ({ row }) => <div className="text-slate-600">{row.getValue("email")}</div>,
        },
        {
            accessorKey: "phone",
            header: "Phone",
            cell: ({ row }) => <div className="text-slate-600 font-mono text-xs">{row.getValue("phone") || "N/A"}</div>,
        },
        {
            accessorKey: "role",
            header: "Role",
            cell: ({ row }) => {
                const role = row.getValue("role");
                return (
                    <Badge variant={role === 'admin' ? 'default' : 'secondary'} className="capitalize rounded-lg px-2.5 py-0.5">
                        {role}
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
                    <div className="flex items-center gap-2">
                        <div className={`h-2 w-2 rounded-full ${isActive ? 'bg-emerald-500' : 'bg-slate-300'}`} />
                        <span className={`text-sm ${isActive ? 'text-emerald-600 font-medium' : 'text-slate-500'}`}>
                            {isActive ? 'Active' : 'Inactive'}
                        </span>
                    </div>
                );
            },
        },
        {
            accessorKey: "created_at",
            header: "Created At",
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
                        <DropdownMenuContent align="end" className="rounded-xl">
                            <DropdownMenuLabel>Actions</DropdownMenuLabel>
                            <DropdownMenuItem asChild>
                                <Link href={route('admin.users.show', row.original.id)} className="cursor-pointer flex items-center">
                                    <Eye className="mr-2 h-4 w-4" />
                                    View Details
                                </Link>
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem
                                onClick={() => navigator.clipboard.writeText(row.original.email)}
                                className="cursor-pointer"
                            >
                                Copy Email
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem
                                className="cursor-pointer"
                                onClick={() => openEditModal(row.original)}
                            >
                                <Pencil className="mr-2 h-4 w-4" />
                                Edit User
                            </DropdownMenuItem>
                            <DropdownMenuItem
                                className="cursor-pointer text-rose-600 focus:text-rose-600 focus:bg-rose-50"
                                onClick={() => openDeleteConfirm(row.original)}
                            >
                                <Trash2 className="mr-2 h-4 w-4" />
                                Delete User
                            </DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                )
            },
        },
    ];

    return (
        <AdminLayout title="User Management">
            <Head title="User Management" />

            <div className="flex items-center justify-between mb-6">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-slate-900">Users</h1>
                    <p className="text-slate-500 text-sm">Manage your platform users and their permissions.</p>
                </div>
                <Button
                    onClick={openCreateModal}
                    className="rounded-xl bg-primary hover:bg-primary/90 shadow-lg shadow-primary/20"
                >
                    <Plus className="mr-2 h-4 w-4" />
                    Add User
                </Button>
            </div>

            <DataTable
                columns={columns}
                data={users.items}
                pagination={users.pagination}
                filterColumn="name"
            />

            <Modal show={showModal} onClose={closeModal} maxWidth="2xl">
                <div className="p-6">
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-xl font-bold text-slate-900">
                            {editingUser ? "Edit User" : "Add New User"}
                        </h2>
                        <Button variant="ghost" size="icon" onClick={closeModal} className="rounded-full">
                            <X className="h-4 w-4" />
                        </Button>
                    </div>

                    <form onSubmit={submit} className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label htmlFor="name">Name</Label>
                                <Input
                                    id="name"
                                    value={data.name}
                                    onChange={(e) => setData("name", e.target.value)}
                                    placeholder="John Doe"
                                    className="rounded-xl"
                                />
                                <InputError message={errors.name} />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="email">Email</Label>
                                <Input
                                    id="email"
                                    type="email"
                                    value={data.email}
                                    onChange={(e) => setData("email", e.target.value)}
                                    placeholder="john@example.com"
                                    className="rounded-xl"
                                />
                                <InputError message={errors.email} />
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label htmlFor="phone">Phone</Label>
                                <Input
                                    id="phone"
                                    value={data.phone}
                                    onChange={(e) => setData("phone", e.target.value)}
                                    placeholder="+91 9876543210"
                                    className="rounded-xl"
                                />
                                <InputError message={errors.phone} />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="role">Role</Label>
                                <Select
                                    value={data.role}
                                    onValueChange={(value) => setData("role", value)}
                                >
                                    <SelectTrigger className="rounded-xl">
                                        <SelectValue placeholder="Select role" />
                                    </SelectTrigger>
                                    <SelectContent className="rounded-xl">
                                        <SelectItem value="user">User</SelectItem>
                                       
                                    </SelectContent>
                                </Select>
                                <InputError message={errors.role} />
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label htmlFor="password">
                                    Password {editingUser && "(Leave blank to keep current)"}
                                </Label>
                                <Input
                                    id="password"
                                    type="password"
                                    value={data.password}
                                    onChange={(e) => setData("password", e.target.value)}
                                    placeholder="••••••••"
                                    className="rounded-xl"
                                />
                                <InputError message={errors.password} />
                            </div>
                            {editingUser && (
                                <div className="space-y-2">
                                    <Label htmlFor="status">Status</Label>
                                    <Select
                                        value={data.is_active ? "1" : "0"}
                                        onValueChange={(value) => setData("is_active", value === "1")}
                                    >
                                        <SelectTrigger className="rounded-xl">
                                            <SelectValue placeholder="Select status" />
                                        </SelectTrigger>
                                        <SelectContent className="rounded-xl">
                                            <SelectItem value="1">Active</SelectItem>
                                            <SelectItem value="0">Inactive</SelectItem>
                                        </SelectContent>
                                    </Select>
                                    <InputError message={errors.is_active} />
                                </div>
                            )}
                        </div>

                        <div className="flex justify-end gap-3 mt-6">
                            <Button type="button" variant="outline" onClick={closeModal} className="rounded-xl">
                                Cancel
                            </Button>
                            <Button
                                type="submit"
                                disabled={processing}
                                className="rounded-xl bg-primary hover:bg-primary/90 min-w-[100px]"
                            >
                                {processing ? "Saving..." : editingUser ? "Update User" : "Create User"}
                            </Button>
                        </div>
                    </form>
                </div>
            </Modal>

            <ConfirmAction
                open={showDeleteConfirm}
                onOpenChange={setShowDeleteConfirm}
                onConfirm={handleDelete}
                title="Delete User"
                description={`Are you sure you want to delete ${userToDelete?.name}? This action cannot be undone.`}
            />
        </AdminLayout>
    );
}
