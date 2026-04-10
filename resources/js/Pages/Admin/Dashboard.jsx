import * as React from "react"
import AdminLayout from "@/Layouts/AdminLayout"
import { Head, Link } from "@inertiajs/react"
import { Badge } from "@/Components/ui/badge"
import { Button } from "@/Components/ui/button"
import {
    Users,
    Package,
    TrendingUp,
    DollarSign,
    ArrowUpRight,
    ArrowDownRight,
    Calendar as CalendarIcon,
    Filter,
    Layers,
    Copy,
    Box,
    Wrench
} from "lucide-react"
import { router } from "@inertiajs/react"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/Components/ui/select"
import { Input } from "@/Components/ui/input"
import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip as ChartTooltip,
    ResponsiveContainer,
    PieChart,
    Pie,
    Cell,
} from "recharts"

export default function Dashboard({ stats, productInventory, recentOrders, filters, growthData, maintenanceUnits }) {
    const [range, setRange] = React.useState(filters.range || 'all')
    const [startDate, setStartDate] = React.useState(filters.start_date || '')
    const [endDate, setEndDate] = React.useState(filters.end_date || '')

    const handleRangeChange = (value) => {
        setRange(value)
        if (value !== 'custom') {
            router.get(route('admin.dashboard'), { filter: value }, {
                preserveState: true,
                preserveScroll: true,
            })
        }
    }

    const applyCustomFilter = () => {
        if (startDate && endDate) {
            router.get(route('admin.dashboard'), { 
                filter: 'custom',
                start_date: startDate,
                end_date: endDate
            }, {
                preserveState: true,
                preserveScroll: true,
            })
        }
    }
    const formatCurrency = (amount) => {
        return new Intl.NumberFormat("en-IN", {
            style: "currency",
            currency: "INR",
            maximumFractionDigits: 0,
        }).format(amount);
    };

    const dashboardStats = [
        {
            title: "Active Users",
            value: stats.active_users.toLocaleString(),
            subtext: `Total ${stats.total_users} users`,
            icon: Users,
            color: "text-blue-600",
            bg: "bg-blue-50"
        },
        {
            title: "Total Subscriptions",
            value: stats.total_subscriptions.toLocaleString(),
            subtext: "Active & Installed",
            icon: Package,
            color: "text-emerald-600",
            bg: "bg-emerald-50"
        },
        {
            title: "Total Revenue",
            value: formatCurrency(stats.total_revenue),
            subtext: "Successful payments",
            icon: DollarSign,
            color: "text-indigo-600",
            bg: "bg-indigo-50"
        },
        {
            title: "Pending Payouts",
            value: formatCurrency(stats.pending_payouts),
            subtext: "Refund liabilities",
            icon: TrendingUp,
            color: "text-amber-600",
            bg: "bg-amber-50"
        },
    ]

    return (
        <AdminLayout title="Dashboard">
            <Head title="Admin Dashboard" />
            <div className="flex flex-col gap-8">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-black tracking-tight text-slate-900italics">Welcome Back, Admin</h1>
                        <p className="text-slate-500 font-medium">Here's what's happening with your business today.</p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                        <div className="flex items-center gap-2 bg-white border border-slate-100 rounded-2xl p-1 shadow-sm">
                            <Select value={range} onValueChange={handleRangeChange}>
                                <SelectTrigger className="w-[180px] border-none shadow-none focus:ring-0 font-bold text-xs uppercase tracking-widest text-slate-500">
                                    <div className="flex items-center gap-2">
                                        <Filter className="w-3.5 h-3.5" />
                                        <SelectValue placeholder="Select Range" />
                                    </div>
                                </SelectTrigger>
                                <SelectContent className="rounded-xl border-slate-100 shadow-xl">
                                    <SelectItem value="all">All Time</SelectItem>
                                    <SelectItem value="today">Today</SelectItem>
                                    <SelectItem value="yesterday">Yesterday</SelectItem>
                                    <SelectItem value="this_month">This Month</SelectItem>
                                    <SelectItem value="last_month">Last Month</SelectItem>
                                    <SelectItem value="quarterly">Quarterly</SelectItem>
                                    <SelectItem value="this_year">This Year</SelectItem>
                                    <SelectItem value="last_year">Last Year</SelectItem>
                                    <SelectItem value="custom">Custom Range</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>

                        {range === 'custom' && (
                            <div className="flex items-center gap-3 animate-in fade-in slide-in-from-right-4 duration-500">
                                <div className="flex items-center gap-4 bg-white border border-slate-100 rounded-3xl px-6 py-2 shadow-sm">
                                    <div className="flex flex-col">
                                        <span className="text-[8px] font-black text-slate-400 uppercase tracking-tighter mb-0.5">Start Date</span>
                                        <Input 
                                            type="date" 
                                            className="h-6 border-none shadow-none focus-visible:ring-0 text-[11px] font-bold p-0 min-w-[120px] bg-transparent"
                                            value={startDate}
                                            onChange={(e) => setStartDate(e.target.value)}
                                        />
                                    </div>
                                    <div className="w-px h-8 bg-slate-100 flex-shrink-0" />
                                    <div className="flex flex-col">
                                        <span className="text-[8px] font-black text-slate-400 uppercase tracking-tighter mb-0.5">End Date</span>
                                        <Input 
                                            type="date" 
                                            className="h-6 border-none shadow-none focus-visible:ring-0 text-[11px] font-bold p-0 min-w-[120px] bg-transparent"
                                            value={endDate}
                                            onChange={(e) => setEndDate(e.target.value)}
                                        />
                                    </div>
                                </div>
                                <Button 
                                    size="sm" 
                                    className="rounded-3xl h-12 px-8 font-black text-[10px] uppercase tracking-widest bg-indigo-600 hover:bg-indigo-700 shadow-lg shadow-indigo-100 transition-all hover:scale-105 active:scale-95 border-none"
                                    onClick={applyCustomFilter}
                                >
                                    Apply Filter
                                </Button>
                            </div>
                        )}
                    </div>
                </div>

                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                    {dashboardStats.map((stat, index) => (
                        <div key={index} className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm transition-all hover:shadow-md">
                            <div className="flex items-center justify-between mb-4">
                                <div className={`p-2.5 ${stat.bg} ${stat.color} rounded-2xl`}>
                                    <stat.icon className="size-5" />
                                </div>
                            </div>
                            <div>
                                <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">{stat.title}</p>
                                <h3 className="text-2xl font-black mt-1 tracking-tight text-slate-900">{stat.value}</h3>
                                <p className="text-[10px] text-slate-500 font-medium mt-1">{stat.subtext}</p>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="bg-white border border-slate-100 rounded-3xl p-5 flex items-center justify-between shadow-sm">
                        <div className="flex items-center gap-4">
                            <div className="p-3 bg-indigo-50 text-indigo-600 rounded-2xl">
                                <Layers className="w-5 h-5" />
                            </div>
                            <div>
                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Total Products</p>
                                <h4 className="text-xl font-black text-slate-900">{stats.total_products}</h4>
                            </div>
                        </div>
                    </div>
                    <div className="bg-white border border-slate-100 rounded-3xl p-5 flex items-center justify-between shadow-sm">
                        <div className="flex items-center gap-4">
                            <div className="p-3 bg-purple-50 text-purple-600 rounded-2xl">
                                <Copy className="w-5 h-5" />
                            </div>
                            <div>
                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Total Variants</p>
                                <h4 className="text-xl font-black text-slate-900">{stats.total_variants}</h4>
                            </div>
                        </div>
                    </div>
                    <div className="bg-white border border-slate-100 rounded-3xl p-5 flex items-center justify-between shadow-sm">
                        <div className="flex items-center gap-4">
                            <div className="p-3 bg-rose-50 text-rose-600 rounded-2xl">
                                <Box className="w-5 h-5" />
                            </div>
                            <div>
                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Total Inventory Units</p>
                                <h4 className="text-xl font-black text-slate-900">{stats.total_units}</h4>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="grid gap-8 lg:grid-cols-3">
                    <div className="lg:col-span-2 space-y-8">
                        {/* Growth Track - Moved to Left (Large Area) */}
                        <div className="rounded-3xl border border-slate-100 bg-white shadow-sm p-8">
                            <h3 className="text-lg font-black text-slate-900 mb-6 flex items-center gap-2">
                                <TrendingUp className="w-5 h-5 text-indigo-600" />
                                Growth Track
                            </h3>
                            <div className="h-[350px] w-full mt-4">
                                <ResponsiveContainer width="100%" height="100%">
                                    <AreaChart data={growthData}>
                                        <defs>
                                            <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                                                <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                                            </linearGradient>
                                        </defs>
                                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                                        <XAxis 
                                            dataKey="name" 
                                            axisLine={false} 
                                            tickLine={false} 
                                            tick={{ fontSize: 10, fill: '#94a3b8', fontWeight: 600 }}
                                            dy={10}
                                        />
                                        <YAxis 
                                            axisLine={false} 
                                            tickLine={false} 
                                            tick={{ fontSize: 10, fill: '#94a3b8', fontWeight: 600 }}
                                            tickFormatter={(value) => `₹${value >= 1000 ? value / 1000 + 'k' : value}`}
                                        />
                                        <ChartTooltip 
                                            content={({ active, payload, label }) => {
                                                if (active && payload && payload.length) {
                                                    return (
                                                        <div className="bg-white border border-slate-100 p-3 rounded-xl shadow-xl">
                                                            <p className="text-[10px] font-black text-slate-400 uppercase mb-1">{label}</p>
                                                            <p className="text-sm font-black text-indigo-600">
                                                                {formatCurrency(payload[0].value)}
                                                            </p>
                                                        </div>
                                                    )
                                                }
                                                return null
                                            }}
                                        />
                                        <Area 
                                            type="monotone" 
                                            dataKey="revenue" 
                                            stroke="#6366f1" 
                                            strokeWidth={3}
                                            fillOpacity={1} 
                                            fill="url(#colorRevenue)" 
                                            animationDuration={1500}
                                        />
                                    </AreaChart>
                                </ResponsiveContainer>
                            </div>
                        </div>

                        {/* Recent Orders - Stays on Left */}
                        <div className="rounded-3xl border border-slate-100 bg-white shadow-sm overflow-hidden">
                            <div className="p-8 border-b border-slate-50">
                                <h3 className="text-lg font-black text-slate-900">Recent Orders</h3>
                            </div>
                            <div className="overflow-x-auto">
                                <table className="w-full text-left border-collapse">
                                    <thead>
                                        <tr className="bg-slate-50 border-b border-slate-100">
                                            <th className="px-8 py-4 text-[10px] font-black uppercase text-slate-400">Order</th>
                                            <th className="px-8 py-4 text-[10px] font-black uppercase text-slate-400">Customer</th>
                                            <th className="px-8 py-4 text-[10px] font-black uppercase text-slate-400">Total</th>
                                            <th className="px-8 py-4 text-[10px] font-black uppercase text-slate-400">Status</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-50">
                                        {recentOrders.map((order) => (
                                            <tr key={order.id} className="hover:bg-slate-50/50 transition-colors">
                                                <td className="px-8 py-4">
                                                    <Link href={route('admin.orders.show', order.id)} className="text-sm font-bold text-slate-900 hover:text-indigo-600">
                                                        #{order.order_no}
                                                    </Link>
                                                    <p className="text-[10px] text-slate-400 font-medium">{order.package?.variant?.name}</p>
                                                </td>
                                                <td className="px-8 py-4">
                                                    <div className="text-sm font-bold text-slate-900">{order.user?.name}</div>
                                                    <div className="text-[10px] text-slate-500">{order.user?.email}</div>
                                                </td>
                                                <td className="px-8 py-4 font-black text-slate-900">
                                                    {formatCurrency(order.total_amount)}
                                                </td>
                                                <td className="px-8 py-4">
                                                    <Badge className="capitalize rounded-lg px-2 py-0.5 text-[10px] font-bold shadow-none">
                                                        {order.status}
                                                    </Badge>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>

                    <div className="space-y-8">
                        {/* Inventory Status - Moved to Right Sidebar */}
                        <div className="rounded-3xl border border-slate-100 bg-white shadow-sm p-8">
                            <h3 className="text-lg font-black text-slate-900 mb-6 flex items-center gap-2">
                                <Package className="w-5 h-5 text-indigo-600" />
                                Inventory Status
                            </h3>
                            <div className="grid grid-cols-1 gap-8">
                                {productInventory.map((product) => {
                                    const chartData = [
                                        { name: 'Rented', value: product.rented_units, color: '#6366f1' },
                                        { name: 'Available', value: product.available_units, color: '#10b981' },
                                        { name: 'Reserved', value: product.reserved_units, color: '#f59e0b' },
                                        { name: 'Maintenance', value: product.maintenance_units, color: '#f43f5e' },
                                        { name: 'Retired', value: product.retired_units, color: '#94a3b8' }
                                    ].filter(d => d.value > 0);

                                    const total = product.total_units || 1;
                                    const rentedPercent = Math.round((product.rented_units / total) * 100);

                                    const legend = [
                                        { label: 'Rent', count: product.rented_units, color: 'bg-indigo-500' },
                                        { label: 'Avail', count: product.available_units, color: 'bg-emerald-500' },
                                        { label: 'Resv', count: product.reserved_units, color: 'bg-amber-500' },
                                        { label: 'Maint', count: product.maintenance_units, color: 'bg-rose-500' },
                                        { label: 'Retrd', count: product.retired_units, color: 'bg-slate-400' },
                                    ];

                                    return (
                                        <div key={product.id} className="flex flex-col items-center justify-center p-6 border border-slate-50 rounded-[2rem] bg-slate-50/30 hover:bg-white hover:border-slate-200 transition-all duration-500 group shadow-sm hover:shadow-lg">
                                            <div className="relative w-full h-[180px] mb-4">
                                                <ResponsiveContainer width="100%" height="100%">
                                                    <PieChart>
                                                        <Pie
                                                            data={chartData}
                                                            cx="50%"
                                                            cy="50%"
                                                            innerRadius={55}
                                                            outerRadius={75}
                                                            paddingAngle={4}
                                                            dataKey="value"
                                                            stroke="none"
                                                            animationDuration={1500}
                                                        >
                                                            {chartData.map((entry, index) => (
                                                                <Cell key={`cell-${index}`} fill={entry.color} />
                                                            ))}
                                                        </Pie>
                                                        <ChartTooltip 
                                                            content={({ active, payload }) => {
                                                                if (active && payload && payload.length) {
                                                                    return (
                                                                        <div className="bg-white border border-slate-100 p-2 rounded-xl shadow-xl">
                                                                            <p className="text-[9px] font-black text-slate-400 uppercase mb-0.5">{payload[0].name}</p>
                                                                            <p className="text-xs font-black text-slate-900">{payload[0].value} Units</p>
                                                                        </div>
                                                                    )
                                                                }
                                                                return null
                                                            }}
                                                        />
                                                    </PieChart>
                                                </ResponsiveContainer>
                                                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                                                    <span className="text-2xl font-black text-slate-900 italic tracking-tighter">{rentedPercent}%</span>
                                                    <span className="text-[8px] font-black text-slate-400 uppercase tracking-widest leading-none mt-0.5">Util</span>
                                                </div>
                                            </div>
                                            
                                            <div className="text-center mb-4">
                                                <h4 className="text-sm font-black text-slate-900 leading-tight mb-1">{product.name}</h4>
                                                <span className="text-[8px] font-black text-slate-400 uppercase tracking-widest">{product.total_units} Total Units</span>
                                            </div>

                                            <div className="grid grid-cols-5 gap-1 w-full">
                                                {legend.map((item, i) => (
                                                    <div key={i} className="flex flex-col items-center">
                                                        <div className={`size-1 rounded-full ${item.color} mb-1`} />
                                                        <span className="text-[8px] font-black text-slate-900">{item.count}</span>
                                                        <span className="text-[6px] font-black text-slate-400 uppercase tracking-tighter">{item.label}</span>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    )
                                })}
                                {productInventory.length === 0 && (
                                    <p className="text-sm text-slate-500 italic text-center py-8">No products found.</p>
                                )}
                            </div>
                        </div>

                        {/* Maintenance List - Replaces Pro Tip */}
                        <div className="rounded-3xl border border-slate-100 bg-white shadow-sm p-8">
                            <h3 className="text-lg font-black text-slate-900 mb-6 flex items-center gap-2">
                                <div className="p-2 bg-rose-50 text-rose-600 rounded-xl">
                                    <Package className="w-5 h-5 flex-shrink-0" />
                                </div>
                                Maintenance Alerts
                            </h3>
                            <div className="space-y-4">
                                {maintenanceUnits.map((unit) => (
                                    <div key={unit.id} className="flex items-center justify-between p-4 border border-slate-50 rounded-2xl bg-slate-50/50 hover:bg-white hover:border-slate-200 transition-all group">
                                        <div className="flex items-center gap-3">
                                            <div className="size-2 rounded-full bg-rose-500 shadow-[0_0_8px_rgba(244,63,94,0.4)]" />
                                            <div>
                                                <p className="text-xs font-black text-slate-900 leading-none mb-1">{unit.variant?.product?.name}</p>
                                                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">{unit.serial_no || `Unit #${unit.id}`}</p>
                                            </div>
                                        </div>
                                        <Link 
                                            href={route('admin.rental_variants.show', unit.variant_id)}
                                            className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-all"
                                        >
                                            <ArrowUpRight className="size-4" />
                                        </Link>
                                    </div>
                                ))}
                                {maintenanceUnits.length === 0 && (
                                    <div className="text-center py-8">
                                        <div className="p-4 bg-emerald-50 text-emerald-600 rounded-full inline-flex mb-3">
                                            <Wrench className="size-6" />
                                        </div>
                                        <p className="text-sm font-black text-slate-900">All Systems Go!</p>
                                        <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1">No units in maintenance</p>
                                    </div>
                                )}
                                <Button 
                                    variant="outline"
                                    className="w-full mt-4 rounded-2xl border-slate-100 font-black text-[10px] uppercase tracking-widest hover:bg-slate-50"
                                    asChild
                                >
                                    <Link href={route('admin.rentals_category.index')}>
                                        View All Inventory
                                    </Link>
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AdminLayout>
    )
}
