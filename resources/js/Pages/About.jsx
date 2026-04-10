import React from 'react';
import MainLayout from '@/Layouts/MainLayout';
import Hero from '@/Components/sections/about/Hero';
import { Head } from '@inertiajs/react';
import WhoWeAre from '@/Components/sections/about/WhoWeAre';
import WhyChooseUs from '@/Components/sections/about/WhyChooseUs';
import Stats from '@/Components/sections/about/Stats';
import FinalCTA from '@/Components/sections/home/FinalCta';


export default function About() {
    return (
        <MainLayout>
            <Head title="About" />
            <Hero />
            <WhoWeAre />
            <Stats />
            <WhyChooseUs />
            <FinalCTA/>
        </MainLayout>
    )
}