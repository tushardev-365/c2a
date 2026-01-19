"use client";

import Image from "next/image";
import { ASSETS } from "@/lib/hero-constants";

export default function ScrollDownButtonDesktop() {
  const handleScroll = () => {
    const el = document.getElementById("legal-solutions");
    if (!el) return;

    el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <button
      type="button"
      onClick={handleScroll}
      className="group relative h-[120px] w-[330px] select-none"
    >
      <Image
        src={ASSETS.hero.scrollButton}
        alt=""
        fill
        className="object-contain"
        priority
      />

      <div className="relative z-10 flex h-full w-full items-center justify-center gap-1 -translate-y-[8%]">
        {/*  Hover ONLY on the inner scroll icon */}
        <div
          className="
            flex h-[34px] w-[34px] items-center justify-center rounded-full
            transition-transform duration-200 ease-out
            group-hover:scale-[1.08]
            active:scale-[0.98]
          "
        >
          <Image
            src={ASSETS.hero.scrollArrow}
            alt="Scroll"
            width={18}
            height={26}
            className="select-none"
            priority
          />
        </div>

        <div className="flex flex-col items-start leading-[1.05]">
          <span className="text-[13px] text-[#FFB800]">Scroll</span>
          <span className="text-[13px] text-white">Down</span>
        </div>
      </div>
    </button>
  );
}
