import Image from "next/image";
import Link from "next/link";
import React from "react";

const getData = async (category: string) => {
  const res = await fetch(
    `http://localhost:3000/api/products?cat=${category}`,
    {
      cache: "no-store",
    }
  );

  if (!res.ok) {
    throw new Error("Failed!");
  }

  return res.json();
};

type Props = {
  params: { category: string };
};

const CategoryPage = async ({ params }: Props) => {
  const products: ProductType[] = await getData(params.category);

  return (
    <div className="flex flex-wrap bg-[#FFF8F2] text-[#1A5632]">
      {products.map((item) => (
        <Link
          key={item.id}
          href={`/product/${item.id}`}
          className="w-full sm:w-1/2 lg:w-1/3 h-[60vh] p-6 flex flex-col justify-between border border-[#e5ded3] hover:bg-white/60 transition group"
        >
          {/* IMAGE */}
          {item.img && (
            <div className="relative h-[75%]">
              <Image
                src={item.img}
                alt={item.title}
                fill
                className="object-contain group-hover:scale-105 transition duration-300"
              />
            </div>
          )}

          {/* TEXT */}
          <div className="flex items-center justify-between font-bold">
            <h1 className="text-xl uppercase tracking-wide">
              {item.title}
            </h1>

            {/* PRICE */}
            <h2 className="text-lg font-semibold">
              ₹{item.price}
            </h2>
          </div>

          {/* BUTTON */}
          <button className="hidden group-hover:block bg-[#1A5632] text-white px-4 py-2 rounded-full text-sm transition">
            Add to Cart
          </button>
        </Link>
      ))}
    </div>
  );
};

export default CategoryPage;