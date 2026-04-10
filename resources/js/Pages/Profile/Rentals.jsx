import ProfileLayout from './Layout';
import { Head } from '@inertiajs/react';
import MyRentals from './Partials/MyRentals';

export default function Rentals({ orders }) {
    return (
        <ProfileLayout>
            <Head title="My Rentals" />
            <MyRentals orders={orders} />
        </ProfileLayout>
    );
}
