
import Image from "next/image";
import React from "react";
const getData = async ()=>{
  const res = await fetch("http://localhost:3000/api/products",{
    cache:"no-store"
  })

  if(!res.ok){
    throw new Error("Failed!");
  }

  return res.json()
}
const Featured = async () => {
   const featuredProducts:ProductType[] = await getData()
  return (
    <div className="w-screen overflow-x-scroll bg-[#FFF8F2] text-[#1A5632]">
      
      {/* WRAPPER */}
      <div className="w-max flex">
        
        {/* SINGLE ITEM */}
        {featuredProducts.map((item) => (
          <div
            key={item.id}
            className="w-screen h-[60vh] flex flex-col items-center justify-around p-6 transition-all duration-300 
            hover:bg-[#f3ede3] md:w-[50vw] xl:w-[33vw] xl:h-[90vh]"
          >
            
            {/* IMAGE CONTAINER */}
            {item.img && (
              <div className="relative flex-1 w-full hover:rotate-6 transition-all duration-500">
                <Image
                  src={item.img}
                  alt={item.title}
                  fill
                  className="object-contain drop-shadow-lg"
                />
              </div>
            )}

            {/* TEXT CONTAINER */}
            <div className="flex-1 flex flex-col items-center justify-center text-center gap-4">

              {/* TITLE */}
              <h1
                className="text-xl font-bold uppercase xl:text-2xl 2xl:text-3xl tracking-wide"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                {item.title}
              </h1>

              {/* DESCRIPTION */}
              <p className="p-4 2xl:p-8 text-sm md:text-base text-[#5b5b5b] leading-relaxed">
                {item.desc}
              </p>

              {/* PRICE */}
              <span className="text-xl font-bold text-[#1A5632]">
                ₹{item.price}
              </span>

              {/* BUTTON */}
              <button className="bg-[#1A5632] hover:bg-[#154529] text-white p-3 px-6 rounded-full transition-all duration-300 shadow-md">
                Add to Cart
              </button>

            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Featured;