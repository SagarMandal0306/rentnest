import { Link } from '@inertiajs/react';

export default function Footer() {
    return (
        <footer className="bg-gradient-to-br from-gray-900 via-gray-800 to-black text-gray-300 font-sans">
            <div className="mx-auto max-w-7xl px-6 py-10">

                {/* TOP GRID */}
                <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">

                    {/* BRAND SECTION */}
                    <div className="space-y-6">
                        <Link href="/" className="flex items-center gap-2">
                            <span className="text-2xl font-bold text-white tracking-tight">RentNest</span>
                        </Link>

                        <p className="text-sm leading-relaxed text-gray-400">
                            Rent premium air conditioners and electronic appliances with flexible plans.
                            Experience hassle-free service and swift delivery.
                        </p>

                        {/* SOCIAL ICONS */}
                        <div className="flex gap-4">
                            <a href="https://www.facebook.com/" target='_blank' className="group flex h-10 w-10 items-center justify-center rounded-full bg-gray-800 transition-all duration-300 hover:bg-primary hover:text-white">
                                <span className="sr-only">Facebook</span>
                                <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                                    <path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" />
                                </svg>
                            </a>
                            <a href="https://www.instagram.com/" target='_blank' className="group flex h-10 w-10 items-center justify-center rounded-full bg-gray-800 transition-all duration-300 hover:bg-primary hover:text-white">
                                <span className="sr-only">Instagram</span>
                                <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                                    <path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.468 4.08c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" clipRule="evenodd" />
                                </svg>
                            </a>
                            {/* <a href="#" className="group flex h-10 w-10 items-center justify-center rounded-full bg-gray-800 transition-all duration-300 hover:bg-primary hover:text-white">
                                <span className="sr-only">Twitter</span>
                                <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                                    <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" />
                                </svg>
                            </a> */}
                        </div>
                    </div>

                    {/* QUICK LINKS */}
                    <div>
                        <h3 className="text-sm font-semibold uppercase tracking-wider text-white border-b border-gray-700 pb-2 mb-4 w-max">
                            Quick Links
                        </h3>
                        <ul className="space-y-3 text-sm">
                            {['Home', 'Products', 'How It Works', 'Contact Us'].map((item) => (
                                <li key={item}>
                                    <Link
                                        href={route(item === 'How It Works' ? 'about' : item === 'Products' ? 'services' : item === 'Contact Us' ? 'contact' : 'home')}
                                        className="text-gray-400 hover:text-primary transition-colors duration-200"
                                    >
                                        {item}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* SUPPORT */}
                    <div>
                        <h3 className="text-sm font-semibold uppercase tracking-wider text-white border-b border-gray-700 pb-2 mb-4 w-max">
                            Support
                        </h3>
                        <ul className="space-y-3 text-sm">
                            {[
                                { name: 'FAQ', route: 'faq' },
                                { name: 'Terms & Conditions', route: 'terms' },
                                { name: 'Privacy Policy', route: 'privacy' },
                                { name: 'Refund Policy', route: 'refund' },
                                { name: 'Cancellation Policy', route: 'cancellation' }
                            ].map((item) => (
                                <li key={item.name}>
                                    <Link 
                                        href={item.route === '#' ? '#' : route(item.route)} 
                                        className="text-gray-400 hover:text-primary transition-colors duration-200"
                                    >
                                        {item.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* CONTACT INFO & MAP */}
                    <div className="space-y-6">
                        <h3 className="text-sm font-semibold uppercase tracking-wider text-white border-b border-gray-700 pb-2 mb-4 w-max">
                            Contact
                        </h3>
                        <ul className="space-y-4 text-sm text-gray-400">
                            <li className="flex items-start gap-3 group">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-primary shrink-0 group-hover:text-cyan-400 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                </svg>
                                <a 
                                    href="https://www.google.com/maps/search/?api=1&query=Bhubaneswar+%26+Cuttack+Nayapalli" 
                                    target="_blank" 
                                    rel="noopener noreferrer"
                                    className="hover:text-white transition-colors"
                                >
                                    N6/450, Acharya Vihar<br /> Near Bank Of India , Bhubaneswar
                                </a>
                            </li>
                            <li className="flex items-center gap-3 group">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-primary shrink-0 group-hover:text-cyan-400 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                </svg>
                                <a href="mailto:rentnest@gmail.com" className="hover:text-white transition-colors">
                                    rentnest@gmail.com
                                </a>
                            </li>
                            <li className="flex items-center gap-3 group">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-primary shrink-0 group-hover:text-cyan-400 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                </svg>
                                <a href="tel:+919777049180" className="hover:text-white transition-colors">
                                    +91 9779049180
                                </a>
                            </li>
                        </ul>
                        
                        {/* MAP IFRAME */}
                        {/* <div className="mt-6 rounded-2xl overflow-hidden border border-gray-700/50 shadow-lg group">
                            <iframe 
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2772.4844709913814!2d85.81839117360767!3d20.29516901257333!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a1909783c2e845b%3A0x5e8a3a5829bea6b2!rentnest%20AC%20Rentals%20-%20Bhubaneswar%20%26%20Cuttack!5e1!3m2!1sen!2sin!4v1774960063678!5m2!1sen!2sin" 
                                className="w-full h-32 md:h-40 transition-all duration-500"
                                style={{ border: 0 }} 
                                allowFullScreen="" 
                                loading="lazy" 
                                referrerPolicy="no-referrer-when-downgrade"
                                title="Office Location"
                            ></iframe>
                        </div> */}
                    </div>

                </div>

                {/* BOTTOM BAR */}
                <div className="mt-5 border-t border-gray-800 pt-5 flex flex-col md:flex-row items-center justify-between gap-4">
                    <p className="text-sm text-gray-500 text-center md:text-left">
                        &copy; {new Date().getFullYear()} Rentnest. Design & Developed By  <a href="https://www.theuniqueculture.com/" className='text-green-600'> The-Unique-Culture</a>
                    </p>
                    <div className="flex space-x-6">
                        <Link href={route('privacy')} className="text-sm text-gray-500 hover:text-white transition-colors">Privacy Policy</Link>
                        <Link href={route('terms')} className="text-sm text-gray-500 hover:text-white transition-colors">Terms of Service</Link>
                    </div>
                </div>

            </div>
        </footer>
    );
}
