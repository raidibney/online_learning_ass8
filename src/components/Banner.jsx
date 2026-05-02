"use client";
import { Button } from "@heroui/react";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, EffectFade } from "swiper/modules";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/effect-fade";

const slides = [
  {
    id: 1,
    title: "Upgrade Your Skills Today 🚀",
    description: "Master Web Development, Design, and Marketing with hands-on projects and expert guidance.",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=2070&auto=format&fit=crop",
    cta: "Explore Courses",
    link: "/courses"
  },
  {
    id: 2,
    title: "Learn from Industry Experts",
    description: "Get insights from professionals working at top tech companies worldwide.",
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=2071&auto=format&fit=crop",
    cta: "Meet Mentors",
    link: "/mentors"
  },
  {
    id: 3,
    title: "Build Your Professional Portfolio",
    description: "Don't just learn. Build production-ready applications and land your dream job.",
    image: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=2070&auto=format&fit=crop",
    cta: "Join Now",
    link: "/signup"
  }
];

const Banner = () => {
  return (
    <div className="max-w-7xl mx-auto px-2 mt-4">
      <Swiper
        spaceBetween={30}
        effect={"fade"}
        centeredSlides={true}
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
        }}
        pagination={{
          clickable: true,
          dynamicBullets: true,
        }}
        modules={[Autoplay, Pagination, EffectFade]}
        className="mySwiper rounded-2xl overflow-hidden h-[70vh] shadow-2xl"
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide.id}>
            <div 
              className="relative w-full h-full bg-cover bg-center flex items-center"
              style={{ backgroundImage: `url('${slide.image}')` }}
            >
              {/* Premium Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-r from-blue-900/90 via-blue-900/40 to-transparent" />

              <div className="relative max-w-7xl mx-auto px-8 md:px-16 text-white w-full">
                <div className="max-w-2xl">
                  <h1 className="text-4xl md:text-7xl font-extrabold mb-6 leading-tight animate-fade-in-up">
                    {slide.title}
                  </h1>
                  <p className="text-lg md:text-2xl mb-8 text-gray-200 font-light max-w-xl">
                    {slide.description}
                  </p>

                  <div className="flex flex-wrap gap-4">
                    <Link href={slide.link}>
                      <Button 
                        size="lg"
                        className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-10 rounded-full shadow-lg shadow-blue-500/30 transition-all hover:scale-105"
                      >
                        {slide.cta}
                      </Button>
                    </Link>

                    <Link href="/courses">
                      <Button 
                        size="lg"
                        variant="bordered" 
                        className="text-white border-white/40 hover:bg-white/10 backdrop-blur-md px-10 rounded-full"
                      >
                        View Programs
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
      
      {/* Custom Styles for Swiper Bullets */}
      <style jsx global>{`
        .swiper-pagination-bullet-active {
          background: #2563eb !important;
          width: 24px !important;
          border-radius: 5px !important;
        }
      `}</style>
    </div>
  );
};

export default Banner;