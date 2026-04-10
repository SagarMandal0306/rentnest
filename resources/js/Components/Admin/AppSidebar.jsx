import * as React from "react"
import {
    LayoutDashboard,
    Users,
    Package,
    Calendar,
    Settings,
    ShieldCheck,
    CreditCard,
    MessageSquare,
    ChevronRight,
    LogOut,
    User,
    ToolCase,
} from "lucide-react"

import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
    SidebarGroup,
    SidebarGroupLabel,
    SidebarGroupContent,
    SidebarMenuSub,
    SidebarMenuSubItem,
    SidebarMenuSubButton,
} from "@/Components/ui/sidebar"
import {
    Collapsible,
    CollapsibleContent,
    CollapsibleTrigger,
} from "@/Components/ui/collapsible"
import { Link, usePage } from "@inertiajs/react"

const navMain = [
    {
        title: "Dashboard",
        url: "/admin/dashboard",
        icon: LayoutDashboard,
        isActive: true,
    },
    {
        title: "User Management",
        url: route('admin.users.index'),
        icon: Users,
    },
    {
        title: "Rental Products",
        icon: Package,
        items: [
            {
                title: "Rental Category",
                url: route('admin.rentals_category.index'),
            },
            {
                title: "Rental Variants",
                url: route('admin.rental_variants.index'),
            },
            {
                title: "Rental Charges",
                url: route('admin.rental_charges.index'),
            },
            // {
            //     title: "All Products",
            //     url: "/admin/products",
            // },
        ],
    },
    {
        title: "Bookings",
        url: route('admin.orders.index'),
        icon: Calendar,
    },
    {
        title: "KYC Verifications",
        url: route('admin.kyc.index'),
        icon: ShieldCheck,
    },
    {
        title: "Maintenance",
        url: route('admin.maintenance_tickets.index'),
        icon: ToolCase,
    },
]

const navSecondary = [
    // {
    //     title: "Communications",
    //     url: "/admin/messages",
    //     icon: MessageSquare,
    // },
    // {
    //     title: "Payments",
    //     url: "/admin/payments",
    //     icon: CreditCard,
    // },
    {
        title: "Payments",
        url: route('admin.transactions.index'),
        icon: CreditCard,
    },
    {
        title: "Payouts",
        url: route('admin.payouts.index'),
        icon: CreditCard,
    },
]

const navSettings = [
    {
        title: "Settings",
        url: route('admin.profile.edit'),
        icon: Settings,
    },
]

export function AppSidebar({ ...props }) {
    const { auth } = usePage().props;
    const currentPath = window.location.pathname;

    return (
        <Sidebar variant="inset" {...props}>
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" asChild>
                            <Link href="/admin/dashboard">
                                <div className="flex aspect-square size-10 items-center justify-center rounded-xl bg-white shadow-sm ring-1 ring-slate-200 overflow-hidden">
                                    <img
                                        src="/images/logo.png"
                                        alt="Rentnest logo"
                                        className="h-20 w-20 object-contain"
                                    />
                                </div>
                                <div className="grid flex-1 text-left text-sm leading-tight">
                                    <span className="truncate font-semibold">Rentnest Admin</span>
                                    <span className="truncate text-xs text-muted-foreground">Management Console</span>
                                </div>
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>
            <SidebarContent>
                <SidebarGroup>
                    <SidebarGroupLabel>Main Navigation</SidebarGroupLabel>
                    <SidebarGroupContent>
                        <SidebarMenu>
                            {navMain.map((item) => (
                                <React.Fragment key={item.title}>
                                    {item.items ? (
                                        <Collapsible asChild className="group/collapsible">
                                            <SidebarMenuItem>
                                                <CollapsibleTrigger asChild>
                                                    <SidebarMenuButton tooltip={item.title}>
                                                        {item.icon && <item.icon />}
                                                        <span>{item.title}</span>
                                                        <ChevronRight className="ml-auto transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90" />
                                                    </SidebarMenuButton>
                                                </CollapsibleTrigger>
                                                <CollapsibleContent>
                                                    <SidebarMenuSub>
                                                        {item.items.map((subItem) => (
                                                            <SidebarMenuSubItem key={subItem.title}>
                                                                <SidebarMenuSubButton asChild isActive={currentPath === subItem.url}>
                                                                    <Link href={subItem.url}>
                                                                        <span>{subItem.title}</span>
                                                                    </Link>
                                                                </SidebarMenuSubButton>
                                                            </SidebarMenuSubItem>
                                                        ))}
                                                    </SidebarMenuSub>
                                                </CollapsibleContent>
                                            </SidebarMenuItem>
                                        </Collapsible>
                                    ) : (
                                        <SidebarMenuItem>
                                            <SidebarMenuButton
                                                asChild
                                                tooltip={item.title}
                                                isActive={currentPath === item.url}
                                            >
                                                <Link href={item.url}>
                                                    <item.icon />
                                                    <span>{item.title}</span>
                                                </Link>
                                            </SidebarMenuButton>
                                        </SidebarMenuItem>
                                    )}
                                </React.Fragment>
                            ))}
                        </SidebarMenu>
                    </SidebarGroupContent>
                </SidebarGroup>

                <SidebarGroup>
                    <SidebarGroupLabel>Operations</SidebarGroupLabel>
                    <SidebarGroupContent>
                        <SidebarMenu>
                            {navSecondary.map((item) => (
                                <SidebarMenuItem key={item.title}>
                                    <SidebarMenuButton
                                        asChild
                                        tooltip={item.title}
                                        isActive={currentPath === item.url}
                                    >
                                        <Link href={item.url}>
                                            <item.icon />
                                            <span>{item.title}</span>
                                        </Link>
                                    </SidebarMenuButton>
                                </SidebarMenuItem>
                            ))}
                        </SidebarMenu>
                    </SidebarGroupContent>
                </SidebarGroup>

                <SidebarGroup className="mt-auto">
                    <SidebarGroupContent>
                        <SidebarMenu>
                            {navSettings.map((item) => (
                                <SidebarMenuItem key={item.title}>
                                    <SidebarMenuButton
                                        asChild
                                        tooltip={item.title}
                                        isActive={currentPath === item.url}
                                    >
                                        <Link href={item.url}>
                                            <item.icon />
                                            <span>{item.title}</span>
                                        </Link>
                                    </SidebarMenuButton>
                                </SidebarMenuItem>
                            ))}
                        </SidebarMenu>
                    </SidebarGroupContent>
                </SidebarGroup>
            </SidebarContent>
            <SidebarFooter>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" className="hover:bg-sidebar-accent">
                            <div className="flex items-center gap-3 px-1 py-1.5 text-left text-sm">
                                <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center">
                                    <User className="h-4 w-4 text-primary" />
                                </div>
                                <div className="grid flex-1 text-left text-sm leading-tight">
                                    <span className="truncate font-semibold">{auth.user.name}</span>
                                    <span className="truncate text-xs text-muted-foreground">{auth.user.email}</span>
                                </div>
                                <ChevronRight className="ml-auto size-4 text-muted-foreground" />
                            </div>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                    <SidebarMenuItem>
                        <SidebarMenuButton asChild className="text-destructive hover:text-destructive hover:bg-destructive/10">
                            <Link href={route('admin.logout')} method="post" as="button" className="w-full text-left flex items-center gap-2">
                                <LogOut className="size-4" />
                                <span>Log out</span>
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarFooter>
        </Sidebar>
    )
}
