import Price from "@/components/price";
import { singleProduct } from "@/app/data";
import Image from "next/image";
import React from "react";

const SingleProductPage = () => {
  return (
    <div className="min-h-screen flex flex-col md:flex-row items-center justify-center gap-10 px-6 lg:px-20 xl:px-40 py-10 bg-[#FFF8F2] text-[#1A5632]">
      
      {/* IMAGE CONTAINER */}
      {singleProduct.img && (
        <div className="relative w-full md:w-1/2 h-[300px] md:h-[500px]">
          <Image
            src={singleProduct.img}
            alt={singleProduct.title}
            fill
            className="object-contain drop-shadow-xl"
            priority
          />
        </div>
      )}

      {/* TEXT CONTAINER */}
      <div className="w-full md:w-1/2 flex flex-col gap-6 md:gap-8">

        {/* TITLE */}
        <h1
          className="text-3xl md:text-4xl xl:text-5xl font-bold uppercase tracking-wide"
          style={{ fontFamily: "var(--font-playfair)" }}
        >
          {singleProduct.title}
        </h1>

        {/* DESCRIPTION */}
        <p className="text-sm md:text-base leading-relaxed text-[#5b5b5b]">
          {singleProduct.desc}
        </p>

        {/* PRICE SECTION */}
        <div className="bg-white/60 backdrop-blur-md p-6 rounded-2xl border border-[#e5ded3] shadow-md">
          <Price
            price={singleProduct.price}
            id={singleProduct.id}
            options={singleProduct.options}
          />
        </div>

      </div>
    </div>
  );
};

export default SingleProductPage;