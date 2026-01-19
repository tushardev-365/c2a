"use client";

import Image from "next/image";

export default function Resources() {
  return (
    <section className="w-full mt-10 lg:mt-16">
      <div className="relative w-full">
        {/* Desktop SVG */}
        <Image
          src="/assets/RectangleReso.svg"
          alt="Resources Section"
          width={1920}
          height={420}
          priority
          className="hidden lg:block w-full h-auto"
        />

        {/* Mobile SVG (already includes button in the SVG) */}
        <Image
          src="/assets/ResourcesResom.svg"
          alt="Resources Section Mobile"
          width={390}
          height={304}
          priority
          className="block lg:hidden w-full h-auto"
        />

        {/* See All Blogs button (Desktop only) */}
        <div className="hidden lg:block absolute right-[44px] top-[26px] z-10">
          <button
            type="button"
            className="group flex items-center gap-3 rounded-[20px] bg-[#FFB703] px-17 py-[28px] shadow-sm"
          >
            <span className="text-[15px] font-semibold text-[#001B39]">
              See All Blogs
            </span>

            <span
              className="
                flex h-[38px] w-[38px] items-center justify-center
                rounded-[12px] bg-[#004E97]
                transition-transform duration-200 ease-out
                group-hover:scale-[1.06]
                active:scale-[0.98]
              "
            >
              {/* Arrow icon */}
              <svg
                width="17"
                height="17"
                viewBox="0 0 16 16"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M6.2 3H13V9.8"
                  stroke="white"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M13 3L3 13"
                  stroke="white"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
