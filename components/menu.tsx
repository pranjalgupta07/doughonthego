"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import CartIcon from "./carticon";

const links = [
  { id: 1, title: "Homepage", url: "/" },
  { id: 2, title: "Menu", url: "/menu" },
  { id: 3, title: "Working Hours", url: "/" },
  { id: 4, title: "Contact", url: "/" },
];

const Menu = () => {
  const [open, setOpen] = useState(false);

  const user = false;

  return (
    <div className="relative">

      {/* MENU ICON */}
      <Image
        src={open ? "/close.jpg" : "/open.jpg"}
        alt="menu icon"
        width={30}
        height={30}
        className="cursor-pointer"
        onClick={() => setOpen(!open)}
      />

      {/* MOBILE MENU OVERLAY */}
      {open && (
        <div className="fixed left-0 top-0 w-full h-screen bg-[#FFF8F2] text-[#1A5632] flex flex-col items-center justify-center gap-8 text-2xl z-50">

          {/* LINKS */}
          {links.map((item) => (
            <Link
              key={item.id}
              href={item.url}
              onClick={() => setOpen(false)}
              className="hover:text-[#d97757] transition font-medium"
            >
              {item.title}
            </Link>
          ))}

          {/* LOGIN / ORDERS */}
          <Link
            href={user ? "/orders" : "/login"}
            onClick={() => setOpen(false)}
            className="bg-[#1A5632] text-white px-6 py-3 rounded-full text-lg hover:bg-[#154529] transition"
          >
            {user ? "Orders" : "Login"}
          </Link>

          {/* CART */}
          <div onClick={() => setOpen(false)} className="mt-2">
            <CartIcon />
          </div>

        </div>
      )}

    </div>
  );
};

export default Menu;