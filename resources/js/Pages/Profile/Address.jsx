import ProfileLayout from './Layout';
import { Head } from '@inertiajs/react';
import AddressInfo from './Partials/AddressInfo';

export default function Address({ addresses }) {
    return (
        <ProfileLayout>
            <Head title="Address Book" />
            <AddressInfo addresses={addresses} />
        </ProfileLayout>
    );
}
