"use client";

import Image from "next/image";
import React, { useEffect, useState } from "react";

const data = [
  {
    id: 1,
    title: "Pizza hits different with the gang.",
    image: "/slider4.jpg",
  },
  {
    id: 2,
    title: "Cravings don't wait, neither should you.",
    image: "/slider7.jpg",
  },
  {
    id: 3,
    title: "Crafted fresh, delivered fast.",
    image: "/slider6.jpg",
  },
];

const Slider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) =>
        prev === data.length - 1 ? 0 : prev + 1
      );
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col lg:flex-row h-[calc(100vh-6.5rem)] md:h-[calc(100vh-8.5rem)] bg-[#FFF8F2] overflow-hidden">
      
      {/* TEXT SECTION */}
      <div className="flex-1 flex flex-col items-center justify-center text-center px-6 md:px-12 lg:px-20 gap-8">
        
        {/* TAG */}
        <span className="uppercase tracking-[0.35em] text-xs md:text-sm text-[#d97757] font-semibold">
          Fresh • Hot • Delivered
        </span>

        {/* TITLE */}
        <h1
          className="text-5xl md:text-6xl xl:text-7xl leading-tight text-[#1A5632] max-w-3xl"
          style={{
            fontFamily: "var(--font-playfair)",
            fontWeight: 700,
          }}
        >
          {data[currentSlide].title}
        </h1>

        {/* SUBTEXT */}
        <p className="text-[#5b5b5b] text-sm md:text-base max-w-xl leading-relaxed font-medium">
          Handcrafted pizzas made with fresh ingredients,
          bold flavors, and delivered right to your doorstep.
        </p>

        {/* BUTTONS */}
        <div className="flex gap-4 flex-wrap justify-center">
          
          <button className="bg-[#1A5632] hover:bg-[#154529] text-white px-8 py-4 rounded-full text-sm md:text-base font-semibold shadow-lg hover:scale-105 transition duration-300">
            Order Now
          </button>

          <button className="border-2 border-[#1A5632] text-[#1A5632] hover:bg-[#1A5632] hover:text-white px-8 py-4 rounded-full text-sm md:text-base font-semibold transition duration-300">
            View Menu
          </button>
        </div>
      </div>

      {/* IMAGE SECTION */}
      <div className="relative flex-1 min-h-[40vh] lg:min-h-full">
        
        {/* DARK OVERLAY FOR PREMIUM LOOK */}
        <div className="absolute inset-0 bg-black/10 z-10"></div>

        <Image
          src={data[currentSlide].image}
          alt="pizza slider image"
          fill
          priority
          className="object-cover object-center transition-all duration-700"
        />
      </div>
    </div>
  );
};

export default Slider;