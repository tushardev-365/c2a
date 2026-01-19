"use client";

import Image from "next/image";
import { useMemo, useState } from "react";

const FAQS = [
  {
    q: "What are the upfront costs?",
    a: "There are no upfront costs. Our team will review your case and explain the next steps clearly before you proceed.",
  },
  {
    q: "Who will be working on my case?",
    a: "Your case will be handled by our experienced legal team and supported by specialists who understand your claim type.",
  },
  {
    q: "Will my information be safe?",
    a: "Yes. Your information is kept private and handled securely. We only use it to evaluate and manage your request.",
  },
  {
    q: "How long will it take to resolve?",
    a: "Timelines vary depending on the case, but we aim to move quickly and keep you updated throughout the process.",
  },
  {
    q: "What cases do you handle?",
    a: "We handle a range of legal claims. Share your details and we’ll confirm eligibility and guide you to the right solution.",
  },
];

export default function Questions() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const items = useMemo(() => FAQS, []);

  return (
    <section className="w-full mt-10 lg:mt-16">
      <div className="relative w-full">
        {/* Desktop: SVG Shape Background (cropped height) */}
        <div className="relative hidden lg:block w-full overflow-hidden h-[730px]">
          <Image
            src="/assets/RectangleQ.svg"
            alt="Questions background"
            width={1920}
            height={560}
            priority
            className="w-[calc(100%+70px)] h-auto ml-[70px] block"
          />
        </div>

        {/* Mobile: Plain Blue Background (stable) */}
        <div className="block lg:hidden w-full px-5">
          <div className="w-full rounded-[22px] bg-[#004E97] px-5 py-8">
            <h2 className="font-serif text-[30px] leading-[36px] text-white">
              Questions? Contact Us
            </h2>

            <div className="mt-7 flex flex-col gap-5">
              {items.map((item, idx) => {
                const isOpen = openIndex === idx;

                return (
                  <div key={item.q} className="w-full">
                    <button
                      type="button"
                      onClick={() => setOpenIndex(isOpen ? null : idx)}
                      className="
                        relative w-full text-left
                        rounded-[14px]
                        bg-[#003A73]
                        px-6 pr-20
                        py-[22px]
                        text-[15px] font-semibold text-white
                      "
                    >
                      {item.q}

                      <span
                        className="
                          absolute right-[14px] top-1/2 -translate-y-1/2
                          flex h-[40px] w-[40px] items-center justify-center
                          rounded-[12px] bg-[#FFB703]
                          text-[#001B39] text-[20px] font-extrabold
                        "
                      >
                        {isOpen ? "−" : "+"}
                      </span>
                    </button>

                    <div
                      className={`
                        overflow-hidden
                        transition-all duration-500 ease-in-out
                        ${isOpen ? "max-h-[220px] opacity-100 mt-3" : "max-h-0 opacity-0 mt-0"}
                      `}
                    >
                      <div className="rounded-[14px] bg-[#002E5E] px-6 py-5 text-[14px] leading-[20px] text-white/85">
                        {item.a}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Desktop Content (overlay on SVG) */}
        <div className="absolute inset-0 z-10 hidden lg:block">
          <div className="mx-auto w-full max-w-[1240px] px-5 lg:px-0 pt-10 lg:pt-16">
            <h2 className="font-serif text-[30px] leading-[36px] text-white lg:text-[40px] lg:leading-[46px]">
              Questions? Contact Us
            </h2>

            <div className="mt-8 flex flex-col gap-5 lg:mt-12 lg:gap-6">
              {items.map((item, idx) => {
                const isOpen = openIndex === idx;

                return (
                  <div key={item.q} className="w-full">
                    <button
                      type="button"
                      onClick={() => setOpenIndex(isOpen ? null : idx)}
                      className="
                        relative w-full text-left
                        rounded-[12px]
                        bg-[#003A73]
                        px-6 pr-20
                        py-[22px]
                        text-[15px] font-semibold text-white
                        lg:px-8 lg:pr-24 lg:py-[26px] lg:text-[16px]
                      "
                    >
                      {item.q}

                      <span
                        className="
                          absolute right-[14px] top-1/2 -translate-y-1/2
                          flex h-[38px] w-[38px] items-center justify-center
                          rounded-[10px] bg-[#FFB703]
                          text-[#001B39] text-[18px] font-extrabold
                          lg:right-[18px] lg:h-[42px] lg:w-[42px] lg:text-[20px]
                        "
                      >
                        {isOpen ? "−" : "+"}
                      </span>
                    </button>

                    <div
                      className={`
                        overflow-hidden
                        transition-all duration-500 ease-in-out
                        ${isOpen ? "max-h-[220px] opacity-100 mt-3" : "max-h-0 opacity-0 mt-0"}
                      `}
                    >
                      <div
                        className="
                          rounded-[12px]
                          bg-[#002E5E]
                          px-6 py-5
                          text-[14px] leading-[20px]
                          text-white/85
                          lg:px-8 lg:py-6 lg:text-[15px] lg:leading-[22px]
                        "
                      >
                        {item.a}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Important: remove extra padding since SVG is cropped now */}
            <div className="h-6" />
          </div>
        </div>
      </div>
    </section>
  );
}
