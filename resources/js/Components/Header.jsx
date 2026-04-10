import { Link, usePage } from '@inertiajs/react';
import { User } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function Header() {
    const { auth } = usePage().props;
    const [open, setOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navItems = [
        { name: "Home", route: "home" },
        { name: "About Us", route: "about" },
        { name: "Services", route: "services" },
        { name: "Contact", route: "contact" },
    ];

    return (
        <nav
            className={`sticky top-0 z-50 transition-all duration-300 ${scrolled
                ? 'bg-white/80 backdrop-blur-md shadow-sm border-b border-gray-100/50'
                : 'bg-white border-b border-transparent'
                }`}
        >
            <div className="mx-auto max-w-7xl px-6">
                <div className="flex h-20 items-center justify-between">

                    {/* LEFT - LOGO */}
                    <Link href="/" className="flex items-center gap-2 group">
                        <img
                            src="/images/logo.png"
                            alt="Logo"
                            className="h-32 w-auto transition-transform duration-300 group-hover:scale-105"
                        />
                    </Link>

                    {/* CENTER - DESKTOP NAV */}
                    <div className="hidden md:flex items-center space-x-8">
                        {navItems.map((item) => (
                            <Link
                                key={item.route}
                                href={route(item.route)}
                                className={`relative px-3 py-2 text-sm font-medium transition-colors duration-300 ${route().current(item.route)
                                    ? 'text-primary'
                                    : 'text-gray-600 hover:text-primary'
                                    }`}
                            >
                                {item.name}
                                {route().current(item.route) && (
                                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary rounded-full" />
                                )}
                                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary scale-x-0 transition-transform duration-300 origin-left hover:scale-x-100" />
                            </Link>
                        ))}
                    </div>

                    {/* RIGHT - AUTH BUTTONS */}
                    <div className="hidden md:flex items-center space-x-6">
                        {auth.user ? (
                            <Link
                                href={route("profile.personal")}
                                className="px-6 py-2.5 rounded-full bg-gradient-to-r from-primary to-secondary text-white text-sm font-semibold shadow-lg shadow-primary/20 hover:shadow-primary/40 transition-all duration-300 hover:-translate-y-0.5"
                            >
                                <User className="w-5 h-5 mr-2"/> 
                            </Link>
                        ) : (
                            <>
                                <Link
                                    href={route("login")}
                                    className="text-sm font-semibold text-gray-600 hover:text-primary transition-colors"
                                >
                                    Log in
                                </Link>

                                <Link
                                    href={route("register")}
                                    className="px-6 py-2.5 rounded-full bg-gradient-to-r from-primary to-secondary text-white text-sm font-semibold shadow-lg shadow-primary/20 hover:shadow-primary/40 transition-all duration-300 hover:-translate-y-0.5"
                                >
                                    Get Started
                                </Link>
                            </>
                        )}
                    </div>

                    {/* MOBILE MENU BUTTON */}
                    <div className="md:hidden">
                        <button
                            onClick={() => setOpen((prev) => !prev)}
                            className="p-2 text-gray-600 rounded-lg hover:bg-gray-100 transition-colors focus:outline-none"
                        >
                            <svg
                                className="h-6 w-6"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                {open ? (
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="2"
                                        d="M6 18L18 6M6 6l12 12"
                                    />
                                ) : (
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="2"
                                        d="M4 6h16M4 12h16M4 18h16"
                                    />
                                )}
                            </svg>
                        </button>
                    </div>
                </div>
            </div>

            {/* MOBILE MENU OVERLAY */}
            <div
                className={`md:hidden absolute top-20 left-0 w-full bg-white/95 backdrop-blur-xl border-b border-gray-100 shadow-lg transition-all duration-300 ease-in-out origin-top ${open ? 'opacity-100 scale-y-100' : 'opacity-0 scale-y-0 pointer-events-none'
                    }`}
            >
                <div className="flex flex-col p-6 space-y-4">
                    {navItems.map((item) => (
                        <Link
                            key={item.route}
                            href={route(item.route)}
                            className={`text-lg font-medium transition-colors ${route().current(item.route)
                                ? 'text-primary'
                                : 'text-gray-600 hover:text-primary'
                                }`}
                            onClick={() => setOpen(false)}
                        >
                            {item.name}
                        </Link>
                    ))}

                    <div className="pt-6 border-t border-gray-100 flex flex-col gap-4">
                        {auth.user ? (
                            <Link
                                href={route("profile.personal")}
                                className="w-full text-center px-6 py-3 rounded-xl bg-primary text-white font-semibold shadow-lg shadow-primary/20"
                                onClick={() => setOpen(false)}
                            >
                                <User className="w-5 h-5 mr-2"/> 
                            </Link>
                        ) : (
                            <>
                                <Link
                                    href={route("login")}
                                    className="w-full text-center px-6 py-3 rounded-xl border border-gray-200 text-gray-700 font-semibold hover:border-primary hover:text-primary transition-colors"
                                    onClick={() => setOpen(false)}
                                >
                                    Log in
                                </Link>
                                <Link
                                    href={route("register")}
                                    className="w-full text-center px-6 py-3 rounded-xl bg-gradient-to-r from-primary to-secondary text-white font-semibold shadow-lg shadow-primary/20"
                                    onClick={() => setOpen(false)}
                                >
                                    Get Started
                                </Link>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
}
