import Header from '@/Components/Header';
import Footer from '@/Components/Footer';
import { Toaster } from "@/Components/ui/toaster"
import FlashMessages from "@/Components/FlashMessages"

export default function MainLayout({ children }) {
    return (
        <div className="min-h-screen flex flex-col bg-gray-50">
            <FlashMessages />
            <Toaster />
            <Header />
            <main className="flex-grow">
                {children}
            </main>
            <Footer />
        </div>
    );
}