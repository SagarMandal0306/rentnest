import { X, Settings2 } from "lucide-react"

import { Button } from "@/Components/ui/button"
import { Input } from "@/Components/ui/input"
import {
    DropdownMenu,
    DropdownMenuCheckboxItem,
    DropdownMenuContent,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/Components/ui/dropdown-menu"

import * as React from "react"
import { useDebounce } from "@/hooks/useDebounce"

export function DataTableToolbar({ table, filterColumn = "email" }) {
    const [searchValue, setSearchValue] = React.useState(
        (table.getColumn(filterColumn)?.getFilterValue()) ?? ""
    )
    const debouncedSearchValue = useDebounce(searchValue, 500)

    React.useEffect(() => {
        table.getColumn(filterColumn)?.setFilterValue(debouncedSearchValue)
    }, [debouncedSearchValue, filterColumn, table])

    const isFiltered = table.getState().columnFilters.length > 0

    return (
        <div className="flex items-center justify-between py-4">
            <div className="flex flex-1 items-center space-x-2">
                <Input
                    placeholder={`Filter by ${filterColumn}...`}
                    value={searchValue}
                    onChange={(event) => setSearchValue(event.target.value)}
                    className="h-9 w-[150px] lg:w-[250px] rounded-xl"
                />
                {isFiltered && (
                    <Button
                        variant="ghost"
                        onClick={() => {
                            setSearchValue("")
                            table.resetColumnFilters()
                        }}
                        className="h-9 px-2 lg:px-3 rounded-xl"
                    >
                        Reset
                        <X className="ml-2 h-4 w-4" />
                    </Button>
                )}
            </div>
            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <Button
                        variant="outline"
                        size="sm"
                        className="ml-auto hidden h-9 lg:flex rounded-xl"
                    >
                        <Settings2 className="mr-2 h-4 w-4" />
                        View
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-[150px] rounded-xl">
                    <DropdownMenuLabel>Toggle columns</DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    {table
                        .getAllColumns()
                        .filter(
                            (column) =>
                                typeof column.accessorFn !== "undefined" && column.getCanHide()
                        )
                        .map((column) => {
                            return (
                                <DropdownMenuCheckboxItem
                                    key={column.id}
                                    className="capitalize"
                                    checked={column.getIsVisible()}
                                    onCheckedChange={(value) => column.toggleVisibility(!!value)}
                                >
                                    {column.id}
                                </DropdownMenuCheckboxItem>
                            )
                        })}
                </DropdownMenuContent>
            </DropdownMenu>
        </div>
    )
}
