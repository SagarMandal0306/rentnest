import { Link, usePage } from '@inertiajs/react';
import { User, MapPin, ShieldCheck, Clock, Settings, Camera, LogOut, ArrowLeft, Wrench, CreditCard } from 'lucide-react';
import MainLayout from '@/Layouts/MainLayout';

export default function ProfileLayout({ children }) {
    const { auth } = usePage().props;
    const user = auth.user;
    const isRoot = route().current('profile');

    const navItems = [
        { id: 'profile.personal', label: 'Personal Information', icon: User, href: route('profile.personal') },
        { id: 'profile.address', label: 'Address Book', icon: MapPin, href: route('profile.address') },
        { id: 'profile.kyc', label: 'KYC Status', icon: ShieldCheck, href: route('profile.kyc') },
        { id: 'profile.rentals', label: 'My Rentals', icon: Clock, href: route('profile.rentals') },
        { id: 'profile.payout', label: 'Payout Methods', icon: CreditCard, href: route('profile.payout') },
        { id: 'profile.maintenance.*', label: 'Maintenance', icon: Wrench, href: route('profile.maintenance.index') },
        { id: 'profile.settings', label: 'Settings', icon: Settings, href: route('profile.settings') },
    ];

    let startDate = new Date(user.created_at).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long'
    })


    return (
        <MainLayout>
            <div className="min-h-screen bg-slate-50/50 py-12">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

                    {/* Top Action Bar (Mobile Only - back button) */}
                    {!isRoot && (
                        <div className="mb-6 lg:hidden">
                            <Link
                                href={route('profile')}
                                className="inline-flex items-center gap-2 text-slate-600 font-semibold hover:text-primary transition-colors"
                            >
                                <ArrowLeft className="h-5 w-5" />
                                Back to Profile
                            </Link>
                        </div>
                    )}

                    {/* Profile Header */}
                    <div className="relative mb-8 overflow-hidden rounded-3xl bg-slate-900 p-8 text-white shadow-2xl sm:p-12">
                        {/* Background Decorative Blobs */}
                        <div className="absolute top-0 -left-1/4 h-full w-full bg-gradient-to-br from-primary/30 to-transparent rounded-full blur-3xl opacity-50"></div>
                        <div className="absolute bottom-0 -right-1/4 h-full w-full bg-gradient-to-tl from-secondary/30 to-transparent rounded-full blur-3xl opacity-50"></div>

                        <div className="relative z-10 flex flex-col items-center gap-8 md:flex-row md:justify-between">
                            <div className="flex flex-col items-center gap-6 md:flex-row">
                                {/* Avatar Section */}
                                <div className="relative group">
                                    <div className="h-24 w-24 overflow-hidden rounded-2xl border-4 border-white/10 bg-slate-800 shadow-xl sm:h-32 sm:w-32">
                                        <img
                                            src={`https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=37c0bf&color=fff&size=200`}
                                            alt={user.name}
                                            className="h-full w-full object-cover"
                                        />
                                    </div>
                                    <button className="absolute -bottom-2 -right-2 rounded-xl bg-white p-2 text-slate-900 shadow-lg hover:bg-slate-50 transition-colors group-hover:scale-110">
                                        <Camera className="h-4 w-4" />
                                    </button>
                                </div>

                                {/* User Info */}
                                <div className="text-center md:text-left">
                                    <h1 className="text-3xl font-bold font-display sm:text-4xl">{user.name}</h1>
                                    <p className="mt-1 text-slate-400">{user.email}</p>
                                    <div className="mt-4 flex flex-wrap justify-center gap-3 md:justify-start">
                                        <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold border ${user.kyc?.status === 'approved'
                                            ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/20'
                                            : 'bg-rose-500/20 text-rose-400 border-rose-500/20'
                                            }`}>
                                            {user.kyc?.status === 'approved' ? 'Verified Account' : 'Unverified Account'}
                                        </span>
                                        <span className="inline-flex items-center rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-slate-300 border border-white/10">
                                            {startDate}
                                        </span>
                                    </div>
                                </div>
                            </div>

                            {/* Action Buttons */}
                            <div className="flex gap-4">
                                <Link
                                    href={route('logout')}
                                    method="post"
                                    as="button"
                                    className="flex items-center gap-2 rounded-xl bg-white/5 px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-white/10 border border-white/10"
                                >
                                    <LogOut className="h-4 w-4" />
                                    Sign Out
                                </Link>
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 gap-8 lg:grid-cols-4">
                        {/* Sidebar Navigation - Hidden on mobile if not root */}
                        <aside className={`lg:col-span-1 ${!isRoot ? 'hidden lg:block' : ''}`}>
                            <nav className="flex flex-col gap-2 rounded-2xl bg-white p-4 shadow-sm border border-slate-100">
                                {navItems.map((item) => {
                                    const Icon = item.icon;
                                    const isActive = route().current(item.id);

                                    return (
                                        <Link
                                            key={item.id}
                                            href={item.href}
                                            className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all duration-200 ${isActive
                                                ? 'bg-primary/10 text-primary'
                                                : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                                                }`}
                                        >
                                            <Icon className={`h-5 w-5 ${isActive ? 'text-primary' : 'text-slate-400'}`} />
                                            {item.label}
                                        </Link>
                                    );
                                })}
                            </nav>

                            {/* Help Card */}
                            <div className="mt-6 rounded-2xl bg-gradient-to-br from-primary to-secondary p-6 text-white shadow-lg">
                                <h3 className="font-bold font-display">Need Help?</h3>
                                <p className="mt-2 text-xs text-white/80 leading-relaxed">
                                    Our support team is available 24/7 to assist with your rentals and inquiries.
                                </p>
                                <Link
                                    href={route('contact')}
                                    className="mt-4 inline-block rounded-lg bg-white/20 px-4 py-2 text-xs font-bold backdrop-blur-sm hover:bg-white/30 transition-all"
                                >
                                    Contact Support
                                </Link>
                            </div>
                        </aside>

                        {/* Main Content Area - Hidden on mobile if root */}
                        <main className={`lg:col-span-3 ${isRoot ? 'hidden lg:block' : ''}`}>
                            <div className="rounded-2xl bg-white p-6 shadow-sm border border-slate-100 sm:p-8 hover:shadow-md transition-shadow duration-300">
                                {children}
                            </div>
                        </main>
                    </div>
                </div>
            </div>
        </MainLayout>
    );
}
