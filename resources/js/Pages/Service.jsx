import ServiceHero from "@/Components/sections/service/Hero";
import Products from "@/Components/sections/home/Products";
import RentalPlans from "@/Components/sections/home/Rentalplans";
import MainLayout from "@/Layouts/MainLayout";
import { Head } from "@inertiajs/react";
import FinalCTA from "@/Components/sections/home/FinalCta";

export default function Service({ products = [] }) {
    return (
        <MainLayout>
            <Head title="Services" />

            <div id="products">
                <Products products={products} />
            </div>
            {/* <div id="plans">
                <RentalPlans />
            </div> */}
            <FinalCTA />
        </MainLayout>
    )
}