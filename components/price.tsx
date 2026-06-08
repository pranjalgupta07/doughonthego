"use client";

import React, { useEffect, useState } from "react";

type Props = {
  price: number;
  id: number;
  options?: { title: string; additionalPrice: number }[];
};

const Price = ({ price, id, options }: Props) => {
  const [total, setTotal] = useState(price);
  const [quantity, setQuantity] = useState(1);
  const [selected, setSelected] = useState(0);

  useEffect(() => {
    const optionPrice = options ? options[selected].additionalPrice : 0;

    setTotal(quantity * (price + optionPrice));
  }, [quantity, selected, options, price]);

  return (
    <div className="flex flex-col gap-6 text-[#1A5632]">

      {/* PRICE */}
      <h2
        className="text-3xl font-bold"
        style={{ fontFamily: "var(--font-playfair)" }}
      >
        ₹{total.toFixed(0)}
      </h2>

      {/* OPTIONS */}
      <div className="flex flex-wrap gap-3">
        {options?.map((option, index) => (
          <button
            key={option.title}
            onClick={() => setSelected(index)}
            className={`px-4 py-2 rounded-full border transition duration-300 text-sm font-medium
              ${
                selected === index
                  ? "bg-[#1A5632] text-white border-[#1A5632]"
                  : "bg-[#FFF8F2] text-[#1A5632] border-[#d9d2c3] hover:border-[#1A5632]"
              }`}
          >
            {option.title}{" "}
            <span className="text-xs opacity-80">
              (+₹{option.additionalPrice})
            </span>
          </button>
        ))}
      </div>

      {/* QUANTITY + CART */}
      <div className="flex items-center justify-between gap-4">

        {/* QUANTITY */}
        <div className="flex items-center justify-between w-full px-4 py-3 border border-[#d9d2c3] rounded-full bg-[#FFF8F2]">

          <span className="text-sm font-medium">Quantity</span>

          <div className="flex items-center gap-4">

            <button
              onClick={() =>
                setQuantity((prev) => (prev > 1 ? prev - 1 : 1))
              }
              className="w-8 h-8 flex items-center justify-center rounded-full border border-[#1A5632] hover:bg-[#1A5632] hover:text-white transition"
            >
              −
            </button>

            <span className="font-semibold">{quantity}</span>

            <button
              onClick={() =>
                setQuantity((prev) => (prev < 9 ? prev + 1 : 9))
              }
              className="w-8 h-8 flex items-center justify-center rounded-full border border-[#1A5632] hover:bg-[#1A5632] hover:text-white transition"
            >
              +
            </button>

          </div>
        </div>

        {/* ADD TO CART */}
        <button className="uppercase w-56 bg-[#1A5632] hover:bg-[#154529] text-white p-3 rounded-full font-semibold shadow-md transition">
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default Price;