import ProfileLayout from './Layout';
import { Head } from '@inertiajs/react';
import KYCStatus from './Partials/KYCStatus';

export default function KYC({ user }) {
    return (
        <ProfileLayout>
            <Head title="KYC Verification" />
            <KYCStatus user={user} />
        </ProfileLayout>
    );
}
