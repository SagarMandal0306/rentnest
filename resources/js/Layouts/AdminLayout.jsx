import * as React from "react"
import { AppSidebar } from "@/Components/Admin/AppSidebar"
import { Separator } from "@/Components/ui/separator"
import {
    SidebarInset,
    SidebarProvider,
    SidebarTrigger,
} from "@/Components/ui/sidebar"

// Note: I don't have breadcrumb component in ui/, so I'll create a simple one or just omit for now.
// Actually let's just use a simple title and Breadcrumb placeholder if needed.

import { Toaster } from "@/Components/ui/toaster"
import FlashMessages from "@/Components/FlashMessages"

export default function AdminLayout({ children, title = "Admin" }) {
    return (
        <SidebarProvider>
            <FlashMessages />
            <Toaster />
            <AppSidebar />
            <SidebarInset>
                <header className="flex h-16 shrink-0 items-center gap-2 transition-[width,height] ease-linear group-has-[[data-collapsible=icon]]/sidebar-wrapper:h-12 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-10">
                    <div className="flex items-center gap-2 px-4">
                        <SidebarTrigger className="-ml-1" />
                        <Separator orientation="vertical" className="mr-2 h-4" />
                        <div className="flex items-center gap-2 font-semibold text-sm">
                            <span className="text-muted-foreground">Admin</span>
                            <Separator orientation="vertical" className="h-4" />
                            <span className="text-foreground">{title}</span>
                        </div>
                    </div>
                </header>
                <div className="flex flex-1 flex-col gap-4 p-4 pt-0">
                    <div className="min-h-[100vh] flex-1 rounded-xl md:min-h-min py-6">
                        {children}
                    </div>
                </div>
            </SidebarInset>
        </SidebarProvider>
    )
}
