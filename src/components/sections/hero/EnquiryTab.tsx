"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ASSETS } from "@/lib/hero-constants";

export default function EnquiryTab() {
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement | null>(null);

  // Close on outside click
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (!open) return;
      if (panelRef.current && !panelRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [open]);

  // Close on ESC
  useEffect(() => {
    function handleEsc(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("keydown", handleEsc);
    return () => document.removeEventListener("keydown", handleEsc);
  }, []);

  return (
    <div className="fixed right-0 top-[240px] z-[60] hidden lg:block">
      <div ref={panelRef} className="relative">
        {/*  Slide-out panel */}
        <div
          className={`
            absolute right-[70px] top-0
            w-[320px]
            rounded-l-[22px]
            bg-[#003F7A]
            shadow-[0px_18px_50px_rgba(0,0,0,0.30)]
            px-5 py-5
            transition-all duration-300 ease-out
            ${open ? "opacity-100 translate-x-0" : "opacity-0 translate-x-[18px] pointer-events-none"}
          `}
        >
          <div className="flex items-start justify-between">
            <div>
              <p className="text-[14px] font-semibold text-white">Enquiry</p>
              <p className="mt-[2px] text-[12px] text-white/80">
                We’ll get back quickly.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setOpen(false)}
              className="
                flex h-8 w-8 items-center justify-center
                rounded-[10px]
                bg-white/15 text-white
                hover:bg-white/25
                transition-colors
              "
              aria-label="Close enquiry panel"
            >
              ✕
            </button>
          </div>

          <div className="mt-4 space-y-3">
            <input
              placeholder="Full Name"
              className="
                h-[44px] w-full rounded-[14px]
                bg-white/12 px-4
                text-[13px] text-white
                placeholder:text-white/70
                outline-none
                ring-1 ring-white/20
                focus:ring-white/35
              "
            />

            <input
              placeholder="Phone Number"
              className="
                h-[44px] w-full rounded-[14px]
                bg-white/12 px-4
                text-[13px] text-white
                placeholder:text-white/70
                outline-none
                ring-1 ring-white/20
                focus:ring-white/35
              "
            />

            <textarea
              placeholder="Your Message"
              rows={3}
              className="
                w-full rounded-[14px]
                bg-white/12 px-4 py-3
                text-[13px] text-white
                placeholder:text-white/70
                outline-none
                ring-1 ring-white/20
                focus:ring-white/35
                resize-none
              "
            />

            <button
              type="button"
              className="
                mt-1 h-[46px] w-full rounded-[14px]
                bg-[#FFB703]
                text-[13px] font-semibold text-[#001B39]
                shadow-[0px_10px_20px_rgba(0,0,0,0.22)]
                hover:brightness-[0.98]
                transition
              "
            >
              Submit Enquiry
            </button>
          </div>
        </div>

        {/*  Enquiry Tab (clickable) */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="relative block"
          aria-label="Open enquiry tab"
        >
          <Image
            src={ASSETS.hero.enquiryTab}
            alt="Enquiry"
            width={92}
            height={180}
            className="h-auto w-[70px] select-none"
            priority
          />
        </button>
      </div>
    </div>
  );
}
