import Link from "next/link";

const CartIcon = () => {
  return (
    <Link href="/cart" className="flex items-center gap-2 group">

      {/* CART ICON */}
      <span className="text-lg group-hover:scale-110 transition">
        🛒
      </span>

      {/* BADGE */}
      <div className="w-5 h-5 bg-[#1A5632] rounded-full text-white text-xs flex items-center justify-center shadow-md">
        0
      </div>

    </Link>
  );
};

export default CartIcon;