import ProfileLayout from './Layout';
import { Head } from '@inertiajs/react';
import UpdatePasswordForm from './Partials/UpdatePasswordForm';

export default function Settings({ user }) {
    return (
        <ProfileLayout>
            <Head title="Account Settings" />
            <div className="space-y-12">
                <div>
                    <h3 className="text-xl font-bold font-display text-slate-900">Account Settings</h3>
                    <p className="mt-1 text-sm text-slate-500 italic">Manage your password and account security.</p>
                </div>

                <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm">
                    <UpdatePasswordForm />
                </div>
            </div>
        </ProfileLayout>
    );
}
