import Image from "next/image";
import React from "react";
import CountDown from "./countdown";

const Offer = () => {
  return (
    <div className="relative h-screen md:h-[70vh] flex flex-col md:flex-row items-center justify-between overflow-hidden">

      {/* BACKGROUND IMAGE */}
      <div className="absolute inset-0 -z-10">
        <Image
          src="/backgroundoffer.jpg"
          alt="offer background"
          fill
          className="object-cover"
          priority
        />
      </div>

      {/* TEXT SECTION */}
      <div className="flex-1 flex flex-col justify-center items-center text-center gap-8 p-6 text-white">

        <h1 className="text-4xl md:text-5xl font-bold xl:text-6xl">
          Cheesy Pizza & Garlic Bread Combo 
        </h1>

        <p className="xl:text-lg max-w-md leading-relaxed">
          Freshly baked, loaded with cheese, and perfectly crispy — made to satisfy every craving.
          Grab this limited-time pizza deal before it’s gone.
        </p>

        <CountDown />

        {/* BUTTON WITH GREEN HOVER */}
        <button className="bg-white text-black hover:bg-[#1A5632] hover:text-white rounded-full py-3 px-8 transition-all duration-300">
          Order Now
        </button>

      </div>

      {/* RIGHT IMAGE */}
      <div className="flex-1 w-full relative md:h-full">
        <Image
          src="/product3.png"
          alt="pizza offer product"
          fill
          className="object-contain"
          priority
        />
      </div>

    </div>
  );
};

export default Offer;