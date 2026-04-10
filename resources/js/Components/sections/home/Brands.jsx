import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import 'swiper/css';

export default function Brands() {
    const brands = [
        { name: "Voltas", logo: "images/brands/voltas.png" },
        { name: "LG", logo: "images/brands/lg.png" },
        { name: "Samsung", logo: "images/brands/samsung.png" },
        { name: "Daikin", logo: "images/brands/daikin.png" },
        { name: "Hitachi", logo: "images/brands/hitachi.png" },
        { name: "Voltas", logo: "images/brands/voltas.png" },
        { name: "LG", logo: "images/brands/lg.png" },
        { name: "Samsung", logo: "images/brands/samsung.png" },
        { name: "Daikin", logo: "images/brands/daikin.png" },
        { name: "Hitachi", logo: "images/brands/hitachi.png" },
       
    ];

    return (
        <section className="bg-white py-24 overflow-hidden">
            <div className="mx-auto max-w-7xl px-6 text-center mb-16">

                {/* Title */}
                <h2 className="text-3xl font-extrabold text-slate-900 sm:text-4xl font-display tracking-tight">
                    We Partner With Leading AC Brands
                </h2>

                <p className="mt-4 text-lg text-slate-600 max-w-2xl mx-auto font-sans leading-relaxed">
                    Choose from trusted brands known for performance,
                    durability, and energy efficiency.
                </p>
            </div>

            {/* Swiper Container */}
            <div className="relative w-full px-4 sm:px-6 lg:px-8">
                <style>
                    {`
                        .swiper-wrapper {
                            transition-timing-function: linear;
                        }
                    `}
                </style>
                <Swiper
                    modules={[Autoplay]}
                    spaceBetween={30}
                    slidesPerView={2}
                    loop={true}
                    speed={3000}
                    autoplay={{
                        delay: 0,
                        disableOnInteraction: false,
                    }}
                    breakpoints={{
                        640: {
                            slidesPerView: 3,
                            spaceBetween: 40,
                        },
                        1024: {
                            slidesPerView: 5,
                            spaceBetween: 50,
                        },
                    }}
                    className="mySwiper"
                >
                    {brands.map((brand, index) => (
                        <SwiperSlide key={index} className="flex justify-center items-center py-4">
                            <div className="flex items-center justify-center rounded-2xl border border-gray-100 bg-white px-8 py-6 shadow-sm grayscale transition-all duration-300 hover:grayscale-0 hover:shadow-md h-32 w-56 mx-auto">
                                <img
                                    src={brand.logo}
                                    alt={brand.name}
                                    className="h-16 w-auto object-contain opacity-60 transition-opacity hover:opacity-100"
                                    onError={(e) => {
                                        e.target.style.display = 'none';
                                        e.target.nextSibling.style.display = 'block';
                                    }}
                                />
                                <span className="hidden text-xl font-bold text-gray-400">{brand.name}</span>
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>
                {/* Gradient Masks */}
                <div className="absolute top-0 left-0 z-10 h-full w-24 bg-gradient-to-r from-white to-transparent pointer-events-none"></div>
                <div className="absolute top-0 right-0 z-10 h-full w-24 bg-gradient-to-l from-white to-transparent pointer-events-none"></div>
            </div>
        </section>
    );
}
