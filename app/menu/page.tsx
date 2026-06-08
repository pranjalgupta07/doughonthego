import { menu } from "@/app/data";
import Link from "next/link";
import React from "react";
const getData = async ()=>{
  const res = await fetch("http://localhost:3000/api/categories",{
    cache:"no-store"
  })

  if(!res.ok){
    throw new Error("Failed!");
    
  }

  return res.json()
}
const MenuPage = async () => {
    const menu:MenuType = await getData()
  return (
    <div className="p-4 lg:px-20 xl:px-40 min-h-[calc(100vh-6rem)] md:min-h-[calc(100vh-9rem)] flex flex-col md:flex-row gap-4 bg-[#FFF8F2] text-[#1A5632]">

      {menu.map((category) => (
        <Link
          href={`/menu/${category.slug}`}
          key={category.id}
          className="relative w-full h-[33vh] md:h-[50vh] lg:h-[60vh] rounded-xl overflow-hidden group shadow-md"
        >

          {/* BACKGROUND IMAGE */}
          <div
            className="absolute inset-0 bg-cover bg-center group-hover:scale-105 transition duration-500"
            style={{ backgroundImage: `url(${category.img})` }}
          />

          {/* DARK OVERLAY FOR TEXT VISIBILITY */}
          <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition" />

          {/* CONTENT */}
          <div className="relative z-10 h-full flex flex-col justify-center p-8 text-white">

            <h1 className="uppercase font-bold text-3xl tracking-wide">
              {category.title}
            </h1>

            <p className="text-sm my-6 text-white/90 max-w-sm">
              {category.desc}
            </p>

            <button className="w-fit bg-[#1A5632] hover:bg-[#154529] text-white py-2 px-5 rounded-full text-sm transition">
              Explore
            </button>

          </div>

        </Link>
      ))}

    </div>
  );
};

export default MenuPage;