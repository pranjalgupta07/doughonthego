import Image from "next/image";
import Link from "next/link";

export default function Page() {
  return (
    <div className="min-h-[calc(100vh-6rem)] md:min-h-[calc(100vh-9rem)] flex items-center justify-center bg-[#FFF8F2] p-4">

      {/* MAIN BOX */}
      <div className="w-full lg:w-[60%] 2xl:w-1/2 shadow-xl rounded-2xl overflow-hidden flex flex-col md:flex-row border border-[#e5ded3] bg-[#FFF8F2]/60 backdrop-blur-md">

        {/* IMAGE SECTION */}
        <div className="relative w-full h-[250px] md:h-[500px] md:flex-1">

          <Image
            src="/loginb.jpg"
            alt="login"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
            priority
          />

        </div>

        {/* FORM SECTION */}
        <div className="p-10 flex flex-col gap-8 md:flex-1 justify-center text-[#1A5632]">

          {/* TITLE */}
          <h1
            className="font-bold text-2xl xl:text-4xl"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Welcome to DoughOnTheGo 
          </h1>

          {/* DESCRIPTION */}
          <p className="text-sm text-[#5b5b5b] leading-relaxed">
            Sign in to your account or create a new one to enjoy hot, fresh pizza delivered fast to your doorstep.
          </p>

          {/* GOOGLE */}
          <button className="flex items-center justify-center gap-3 p-4 rounded-full border border-[#e5ded3] bg-white hover:bg-[#f3ede3] transition shadow-sm">

            <Image
              src="/gicon.jpg"
              alt="google"
              width={20}
              height={20}
            />

            <span className="font-medium text-sm">
              Sign in with Google
            </span>

          </button>

          {/* FACEBOOK */}
          <button className="flex items-center justify-center gap-3 p-4 rounded-full border border-[#e5ded3] bg-white hover:bg-[#f3ede3] transition shadow-sm">

            <Image
              src="/ficon.jpg"
              alt="facebook"
              width={20}
              height={20}
            />

            <span className="font-medium text-sm">
              Sign in with Facebook
            </span>

          </button>

          {/* HELP */}
          <p className="text-sm text-[#5b5b5b]">
            Have a problem?{" "}
            <Link className="underline text-[#1A5632]" href="/">
              Contact us
            </Link>
          </p>

        </div>

      </div>
    </div>
  );
}