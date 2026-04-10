import React from "react"
import { Edit, Trash2, MoreHorizontal, Eye } from "lucide-react"
import { Button } from "@/Components/ui/button"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuTrigger,
} from "@/Components/ui/dropdown-menu"

export function DataTableCellActions({ row, onEdit, onDelete, onView }) {
    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="h-8 w-8 p-0 hover:bg-slate-100 rounded-lg">
                    <span className="sr-only">Open menu</span>
                    <MoreHorizontal className="h-4 w-4" />
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="rounded-xl min-w-[160px]">
                <DropdownMenuLabel>Actions</DropdownMenuLabel>
                {onView && (
                    <DropdownMenuItem
                        onClick={() => onView(row)}
                        className="cursor-pointer py-2"
                    >
                        <Eye className="mr-2 h-4 w-4" />
                        View Details
                    </DropdownMenuItem>
                )}
                {onEdit && (
                    <DropdownMenuItem
                        onClick={() => onEdit(row)}
                        className="cursor-pointer py-2"
                    >
                        <Edit className="mr-2 h-4 w-4" />
                        Edit
                    </DropdownMenuItem>
                )}
                {onDelete && (
                    <DropdownMenuItem
                        onClick={() => onDelete(row)}
                        className="cursor-pointer py-2 text-rose-600 focus:text-rose-600 focus:bg-rose-50"
                    >
                        <Trash2 className="mr-2 h-4 w-4" />
                        Delete
                    </DropdownMenuItem>
                )}
            </DropdownMenuContent>
        </DropdownMenu>
    )
}
