import ProfileLayout from './Layout';
import { Head } from '@inertiajs/react';
import { useEffect } from 'react';

export default function Index() {
    // On desktop, /profile is redundant so we can redirect to /profile/personal
    useEffect(() => {
        if (window.innerWidth >= 1024) {
            window.location.href = route('profile.personal');
        }
    }, []);

    return (
        <ProfileLayout>
            <Head title="My Profile" />
            <div className="hidden lg:block text-center py-12 text-slate-400 italic">
                Redirecting to personal information...
            </div>
            <div className="lg:hidden">
                {/* On mobile, ProfileLayout will render the menu when children is empty or root is active */}
                <p className="text-center text-slate-500 py-8 italic">Choose an option from the menu above.</p>
            </div>
        </ProfileLayout>
    );
}
