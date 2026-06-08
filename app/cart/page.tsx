import Image from "next/image";
import React from "react";

const CartPage = () => {
  return (
    <div className="min-h-[calc(100vh-6rem)] md:min-h-[calc(100vh-9rem)] flex flex-col lg:flex-row bg-[#FFF8F2] text-[#1A5632]">

      {/* PRODUCTS CONTAINER */}
      <div className="h-1/2 p-6 flex flex-col justify-center overflow-scroll lg:h-full lg:w-2/3 2xl:w-1/2 lg:px-20 xl:px-40">

        {/* SINGLE ITEM */}
        {[1, 2, 3].map((item) => (
          <div
            key={item}
            className="flex items-center justify-between mb-6 bg-white/60 p-4 rounded-xl shadow-sm border border-[#e5ded3]"
          >
            <Image
              src="/temporary/p1.jpg"
              alt="pizza"
              width={90}
              height={90}
              className="rounded-md"
            />

            <div className="flex flex-col">
              <h1 className="uppercase text-lg font-bold">
                Sicilian
              </h1>
              <span className="text-sm text-[#5b5b5b]">Large</span>
            </div>

            <h2 className="font-bold text-[#1A5632]">₹799</h2>

            <span className="cursor-pointer text-[#b91c1c] font-bold hover:scale-110 transition">
              ✕
            </span>
          </div>
        ))}

      </div>

      {/* PAYMENT CONTAINER */}
      <div className="h-1/2 p-6 bg-white/70 backdrop-blur-md flex flex-col gap-4 justify-center lg:h-full lg:w-1/3 2xl:w-1/2 lg:px-20 xl:px-40 border-l border-[#e5ded3]">

        <div className="flex justify-between">
          <span>Subtotal (3 items)</span>
          <span>₹817</span>
        </div>

        <div className="flex justify-between">
          <span>Service Cost</span>
          <span>₹0</span>
        </div>

        <div className="flex justify-between">
          <span>Delivery Cost</span>
          <span className="text-green-600 font-medium">FREE</span>
        </div>

        <hr className="my-2 border-[#e5ded3]" />

        <div className="flex justify-between text-lg font-bold">
          <span>TOTAL (INCL. GST)</span>
          <span>₹817</span>
        </div>

        <button className="bg-[#1A5632] hover:bg-[#154529] text-white p-3 rounded-full w-1/2 self-end font-semibold shadow-md transition">
          CHECKOUT
        </button>

      </div>
    </div>
  );
};

export default CartPage;