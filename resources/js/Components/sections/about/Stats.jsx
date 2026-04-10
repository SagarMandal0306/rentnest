import { Users, Building2, Calendar, Star } from "lucide-react";

const stats = [
    {
        id: 1,
        name: 'Happy Customers',
        value: '5,000+',
        icon: Users,
        color: 'text-cyan-400'
    },
    {
        id: 2,
        name: 'Cities Covered',
        value: '10+',
        icon: Building2,
        color: 'text-purple-400'
    },
    {
        id: 3,
        name: 'Years of Service',
        value: '8+',
        icon: Calendar,
        color: 'text-green-400'
    },
    {
        id: 4,
        name: '5-Star Ratings',
        value: '98%',
        icon: Star,
        color: 'text-yellow-400'
    },
];

export default function Stats() {
    return (
        <section className="bg-slate-900 py-16 sm:py-24 relative overflow-hidden">

            {/* Background Effects */}
            <div className="absolute inset-0 opacity-20">
                <div className="absolute top-0 -left-4 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
                <div className="absolute top-0 -right-4 w-72 h-72 bg-cyan-500 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
            </div>

            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid grid-cols-1 gap-y-12 sm:gap-y-16 gap-x-8 text-center lg:grid-cols-4 sm:grid-cols-2">
                    {stats.map((stat, index) => (
                        <div key={stat.id} className="mx-auto flex flex-col items-center gap-y-3 sm:gap-y-4 animate-fade-in-up" style={{ animationDelay: `${index * 150}ms` }}>

                            {/* Icon Container with Glow */}
                            <div className={`p-3 sm:p-4 rounded-2xl bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 shadow-lg shadow-${stat.color.split('-')[1]}-500/10 group hover:scale-110 transition-transform duration-300`}>
                                <stat.icon className={`h-6 w-6 sm:h-8 sm:w-8 ${stat.color} animate-pulse`} />
                            </div>

                            <dd className="order-first text-3xl sm:text-5xl font-semibold tracking-tight text-white font-display">
                                {stat.value}
                            </dd>

                            <dt className="text-sm sm:text-base leading-7 text-slate-400 font-medium tracking-wide">
                                {stat.name}
                            </dt>
                        </div>
                    ))}
                </div>
            </div>

            {/* Divider Line */}
            <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-slate-700 to-transparent"></div>
        </section>
    );
}
