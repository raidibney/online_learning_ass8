"use client";
import React from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay"; // 1. Import Autoplay
import { Button } from "@heroui/react";
import Link from "next/link";

const slides = [
  {
    title: "Upgrade Your Skills Today 🚀",
    description: "Learn from industry experts and master in-demand skills in Web Development and Design.",
    bg: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=2071",
    btnText: "Explore Courses",
    link: "/courses",
  },
  {
    title: "Master Digital Marketing 📈",
    description: "Build powerful brands and drive growth with our comprehensive marketing bootcamps.",
    bg: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2015",
    btnText: "Start Learning",
    link: "/marketing",
  },
  {
    title: "Unlock Your Creativity ✍️",
    description: "Explore our new courses in Creative Writing and Digital Storytelling for all levels.",
    bg: "https://images.unsplash.com/photo-1455390582262-044cdead277a?q=80&w=1973",
    btnText: "View Creative Arts",
    link: "/creative",
  },
];

const SlidingBanner = () => {
  // 2. Initialize the Autoplay plugin (delay is in milliseconds)
  const [emblaRef] = useEmblaCarousel({ loop: true }, [
    Autoplay({ delay: 3000, stopOnInteraction: false })
  ]);

  return (
    <div className="overflow-hidden rounded-lg shadow-2xl cursor-grab active:cursor-grabbing" ref={emblaRef}>
      <div className="flex">
        {slides.map((slide, index) => (
          <div key={index} className="flex-[0_0_100%] min-w-0 relative">
            <div 
              className="h-[60vh] w-full bg-cover bg-no-repeat bg-center flex items-center"
              style={{ backgroundImage: `url('${slide.bg}')` }}
            >
              <div className="w-full h-full bg-slate-900/60 flex items-center">
                <div className="max-w-7xl mx-auto px-6 text-white w-full">
                  <h1 className="text-4xl md:text-6xl font-bold mb-4 max-w-2xl leading-tight">
                    {slide.title}
                  </h1>
                  <p className="text-lg md:text-xl mb-6 max-w-xl text-slate-100">
                    {slide.description}
                  </p>

                  <div className="flex gap-4">
                    <Link href={slide.link}>
                      <Button size="lg" className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold">
                        {slide.btnText}
                      </Button>
                    </Link>
                    <Link href="/pricing">
                      <Button size="lg" variant="bordered" className="text-white border-white hover:bg-white/10">
                        View Pricing
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SlidingBanner;