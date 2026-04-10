import ProfileLayout from './Layout';
import { Head } from '@inertiajs/react';
import PersonalInfo from './Partials/PersonalInfo';

export default function Personal({ user }) {
    return (
        <ProfileLayout>
            <Head title="Personal Information" />
            <PersonalInfo user={user} />
        </ProfileLayout>
    );
}
