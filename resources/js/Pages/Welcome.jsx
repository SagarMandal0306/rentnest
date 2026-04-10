import Brands from '@/Components/sections/home/Brands';
import Faq from '@/Components/sections/home/Faq';
import FinalCTA from '@/Components/sections/home/FinalCta';
import Hero from '@/Components/sections/home/Hero';
import Products from '@/Components/sections/home/Products';
import RentalPlans from '@/Components/sections/home/Rentalplans';
import WhyRent from '@/Components/sections/home/WhyRent';
import MainLayout from '@/Layouts/MainLayout';
import { Head, Link } from '@inertiajs/react';

export default function Welcome({ auth, laravelVersion, phpVersion, products }) {


    return (
        <MainLayout>
            <Head title='Home'></Head>
            <Hero />
            <WhyRent />
            <Brands />
            <Products products={products} />
            {/* <RentalPlans /> */}
            <Faq />
            <FinalCTA />
        </MainLayout>
    );
}
