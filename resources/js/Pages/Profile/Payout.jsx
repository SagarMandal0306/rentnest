import ProfileLayout from './Layout';
import { Head } from '@inertiajs/react';
import PayoutInfo from './Partials/PayoutInfo';

export default function Payout({ payoutDetails }) {
    return (
        <ProfileLayout>
            <Head title="Payout Methods" />
            <PayoutInfo payoutDetails={payoutDetails} />
        </ProfileLayout>
    );
}
