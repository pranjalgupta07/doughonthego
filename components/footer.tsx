import Link from "next/link";
import React from "react";

const Footer = () => {
  return (
    <footer className="bg-[#FFF8F2] border-t border-[#e5ded3] text-[#1A5632]">
      
      <div className="flex flex-col md:flex-row items-center justify-between gap-6 p-6 lg:px-20 xl:px-40">
        
        {/* BRAND */}
        <Link
          href="/"
          className="text-2xl font-bold tracking-wide"
          style={{ fontFamily: "var(--font-playfair)" }}
        >
          DoughOnTheGo
        </Link>

        {/* LINKS */}
        <div className="flex gap-6 text-sm font-medium">
          <Link href="/" className="hover:text-[#d97757] transition">
            Home
          </Link>
          <Link href="/menu" className="hover:text-[#d97757] transition">
            Menu
          </Link>
          <Link href="/" className="hover:text-[#d97757] transition">
            Contact
          </Link>
        </div>

        {/* COPYRIGHT */}
        <p className="text-xs md:text-sm text-[#6b6b6b]">
          © {new Date().getFullYear()} DoughOnTheGo. All rights reserved.
        </p>
      </div>

      {/* BOTTOM STRIP */}
      <div className="text-center text-[11px] md:text-xs py-3 text-[#8a8a8a] border-t border-[#e5ded3]">
        Crafted with love • Fresh ingredients • Fast delivery 
      </div>
      
    </footer>
  );
};

export default Footer;