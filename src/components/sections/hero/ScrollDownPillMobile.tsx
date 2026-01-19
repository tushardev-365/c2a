"use client";

import Image from "next/image";
import { ASSETS } from "@/lib/hero-constants";

export default function ScrollDownPillMobile() {
  const handleScroll = () => {
    const el = document.getElementById("legal-solutions");
    if (!el) return;

    el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <button
      type="button"
      onClick={handleScroll}
      className="inline-flex h-[64px] w-[154px] items-center justify-center gap-2 rounded-[18px] bg-[#0B4A87] px-4 shadow-[0_16px_32px_rgba(0,0,0,0.14)]"
    >
      <span className="inline-flex h-8 w-8 items-center justify-center">
        <Image
          src={ASSETS.hero.scrollArrow}
          alt=""
          width={18}
          height={18}
          className="opacity-95"
        />
      </span>

      <span className="text-[14px] font-medium leading-tight text-white">
        Scroll
        <br />
        Down
      </span>
    </button>
  );
}
