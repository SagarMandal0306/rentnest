import * as React from "react"
import {
    flexRender,
    getCoreRowModel,
    getFilteredRowModel,
    getPaginationRowModel,
    getSortedRowModel,
    useReactTable,
} from "@tanstack/react-table"

import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/Components/ui/table"

import { DataTablePagination } from "./DataTablePagination"
import { DataTableToolbar } from "./DataTableToolbar"
import { DataTableCellActions } from "./DataTableCellActions"

import { router } from "@inertiajs/react"
import { useDebounce } from "@/hooks/useDebounce"

export function DataTable({
    columns,
    data,
    pagination,
    filterColumn = "email",
    searchPlaceholder = "Search...",
    onEdit,
    onDelete,
    onView,
}) {
    const finalColumns = React.useMemo(() => {
        const baseColumns = [...columns];
        if (onEdit || onDelete || onView) {
            baseColumns.push({
                id: "actions",
                header: () => <div className="text-right">Actions</div>,
                cell: ({ row }) => (
                    <div className="text-right">
                        <DataTableCellActions
                            row={row.original}
                            onEdit={onEdit}
                            onDelete={onDelete}
                            onView={onView}
                        />
                    </div>
                ),
            });
        }
        return baseColumns;
    }, [columns, onEdit, onDelete]);

    const [sorting, setSorting] = React.useState([])
    const [columnFilters, setColumnFilters] = React.useState([])
    const [columnVisibility, setColumnVisibility] = React.useState({})
    const [rowSelection, setRowSelection] = React.useState({})

    // Initial state from URL
    React.useEffect(() => {
        const params = new URLSearchParams(window.location.search);
        const sort = params.get('sort');
        if (sort) {
            const desc = sort.startsWith('-');
            const id = desc ? sort.substring(1) : sort;
            setSorting([{ id, desc }]);
        }

        const filter = params.get(`filter[${filterColumn}]`);
        if (filter) {
            setColumnFilters([{ id: filterColumn, value: filter }]);
        }
    }, [filterColumn]);

    const table = useReactTable({
        data,
        columns: finalColumns,
        onSortingChange: (updater) => {
            const nextSorting = typeof updater === 'function' ? updater(sorting) : updater;
            setSorting(nextSorting);

            const sort = nextSorting.length > 0
                ? (nextSorting[0].desc ? `-${nextSorting[0].id}` : nextSorting[0].id)
                : undefined;

            router.get(window.location.pathname, {
                ...Object.fromEntries(new URLSearchParams(window.location.search)),
                sort,
                page: 1, // Reset to first page on sort change
            }, { preserveState: true, preserveScroll: true });
        },
        onColumnFiltersChange: (updater) => {
            const nextFilters = typeof updater === 'function' ? updater(columnFilters) : updater;
            setColumnFilters(nextFilters);

            const filterValue = nextFilters.find(f => f.id === filterColumn)?.value;

            router.get(window.location.pathname, {
                ...Object.fromEntries(new URLSearchParams(window.location.search)),
                [`filter[${filterColumn}]`]: filterValue || undefined,
                page: 1, // Reset to first page on filter change
            }, { preserveState: true, preserveScroll: true });
        },
        getCoreRowModel: getCoreRowModel(),
        manualPagination: true,
        manualSorting: true,
        manualFiltering: true,
        pageCount: pagination?.total_pages ?? -1,
        onColumnVisibilityChange: setColumnVisibility,
        onRowSelectionChange: setRowSelection,
        state: {
            sorting,
            columnFilters,
            columnVisibility,
            rowSelection,
            pagination: {
                pageIndex: (pagination?.current_page ?? 1) - 1,
                pageSize: pagination?.per_page ?? 10,
            }
        },
    })

    return (
        <div className="space-y-4">
            <DataTableToolbar table={table} filterColumn={filterColumn} />
            <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-sm">
                <Table>
                    <TableHeader>
                        {table.getHeaderGroups().map((headerGroup) => (
                            <TableRow key={headerGroup.id} className="hover:bg-transparent border-slate-100">
                                {headerGroup.headers.map((header) => {
                                    return (
                                        <TableHead key={header.id} className="text-slate-500 font-semibold py-4 h-auto">
                                            {header.isPlaceholder
                                                ? null
                                                : flexRender(
                                                    header.column.columnDef.header,
                                                    header.getContext()
                                                )}
                                        </TableHead>
                                    )
                                })}
                            </TableRow>
                        ))}
                    </TableHeader>
                    <TableBody>
                        {table.getRowModel().rows?.length ? (
                            table.getRowModel().rows.map((row) => (
                                <TableRow
                                    key={row.id}
                                    data-state={row.getIsSelected() && "selected"}
                                    className="hover:bg-slate-50/50 border-slate-100 transition-colors"
                                >
                                    {row.getVisibleCells().map((cell) => (
                                        <TableCell key={cell.id} className="py-4">
                                            {flexRender(
                                                cell.column.columnDef.cell,
                                                cell.getContext()
                                            )}
                                        </TableCell>
                                    ))}
                                </TableRow>
                            ))
                        ) : (
                            <TableRow>
                                <TableCell
                                    colSpan={columns.length}
                                    className="h-32 text-center text-slate-500 italic"
                                >
                                    No results found.
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </div>
            <DataTablePagination table={table} />
        </div>
    )
}
