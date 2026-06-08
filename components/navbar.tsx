import React from "react";
import Menu from "./menu";
import Link from "next/link";
import CartIcon from "./carticon";
import Image from "next/image";

const Navbar = () => {
  const user = false;

  return (
    <div className="h-16 md:h-24 px-6 lg:px-20 xl:px-40 flex items-center justify-between border-b border-[#d9d2c3] bg-[#FFF8F2] text-[#1A5632]">
      
      {/* LEFT LINKS */}
      <div className="hidden md:flex gap-8 flex-1 font-medium text-sm tracking-wide">
        <Link
          href="/"
          className="hover:text-[#d97757] transition duration-300"
        >
          Home
        </Link>

        <Link
          href="/menu"
          className="hover:text-[#d97757] transition duration-300"
        >
          Menu
        </Link>

        <Link
          href="/"
          className="hover:text-[#d97757] transition duration-300"
        >
          Contact
        </Link>
      </div>

      {/* LOGO */}
      <div className="flex-1 md:text-center">
        <Link
          href="/"
          className="text-2xl md:text-4xl font-bold tracking-wide"
          style={{ fontFamily: "var(--font-playfair)" }}
        >
          DoughOnTheGo
        </Link>
      </div>

      {/* MOBILE MENU */}
      <div className="md:hidden">
        <Menu />
      </div>

      {/* RIGHT LINKS */}
      <div className="hidden md:flex flex-1 items-center justify-end gap-6">
        
        {/* CONTACT */}
        <div className="flex items-center gap-3 bg-[#1A5632] text-white px-4 py-2 rounded-full shadow-md hover:scale-105 transition duration-300 cursor-pointer">
          <Image
            src="/phone.jpg"
            alt="phone"
            width={18}
            height={18}
            className="rounded-full"
          />

          <div className="flex flex-col leading-tight">
            <span className="text-[10px] uppercase tracking-widest text-[#f3d9d9]">
              Call Now
            </span>

            <span className="text-sm font-semibold">
              +91 98765 43210
            </span>
          </div>
        </div>

        {!user ? (
          <Link
            href="/login"
            className="hover:text-[#d97757] transition duration-300 font-medium"
          >
            Login
          </Link>
        ) : (
          <Link
            href="/orders"
            className="hover:text-[#d97757] transition duration-300 font-medium"
          >
            Orders
          </Link>
        )}

        <CartIcon />
      </div>
    </div>
  );
};

export default Navbar;