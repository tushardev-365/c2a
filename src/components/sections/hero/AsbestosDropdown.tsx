"use client";

import { LAWSUIT_OPTIONS } from "@/lib/hero-constants";

interface AsbestosDropdownProps {
  isOpen: boolean;
  onToggle: () => void;
  selected: (typeof LAWSUIT_OPTIONS)[number];
  onSelect: (value: (typeof LAWSUIT_OPTIONS)[number]) => void;
  variant?: "desktop" | "mobile";
}

export default function AsbestosDropdown({
  isOpen,
  onToggle,
  selected,
  onSelect,
  variant = "desktop",
}: AsbestosDropdownProps) {
  const isMobile = variant === "mobile";

  return (
    <div className="relative">
      {/*  Closed State (click anywhere) */}
      <button
        type="button"
        onClick={onToggle}
        className={[
          "w-full",
          "flex items-center justify-between",
          "rounded-[12px] bg-white shadow-[0_8px_18px_rgba(15,40,70,0.10)]",
          "transition-colors",
          "hover:bg-[#F7FAFF]",
          isMobile
            ? "h-[46px] rounded-[14px] px-4 shadow-[0_10px_20px_rgba(15,40,70,0.10)]"
            : "h-[42px] px-4",
        ].join(" ")}
      >
        <p
          className={[
            "font-semibold text-[#0B4A87]",
            isMobile ? "text-[11px]" : "text-[13px]",
          ].join(" ")}
        >
          Asbestos Exposure Claims
        </p>

        {/* Arrow button (visual only now) */}
        <div
          className={[
            "grid place-items-center rounded-[10px] bg-[#FFB800]",
            "transition-transform duration-200 ease-out",
            isOpen ? "rotate-180" : "rotate-0",
            isMobile ? "h-9 w-7 rounded-[12px]" : "h-8 w-8",
          ].join(" ")}
        >
          <span
            className={[
              "font-black leading-none",
              isMobile ? "text-[14px] text-[#0B4A87]" : "text-[14px] text-white",
            ].join(" ")}
          >
            ˅
          </span>
        </div>
      </button>

      {/*  Open State (smooth animated) */}
      <div
        className={[
          "absolute left-0 right-0 z-[210] overflow-hidden rounded-[14px] border border-[#0B4A87] bg-white shadow-[0_20px_50px_rgba(0,0,0,0.12)]",
          "origin-top transition-all duration-200 ease-out",
          isMobile ? "top-[54px] rounded-[16px]" : "top-[48px]",
          isOpen
            ? "opacity-100 translate-y-0 scale-100 max-h-[320px] pointer-events-auto"
            : "opacity-0 -translate-y-2 scale-[0.98] max-h-0 pointer-events-none",
        ].join(" ")}
      >
        {/* Header */}
        <div
          className={[
            "flex items-center justify-between px-4",
            isMobile ? "py-[12px]" : "py-[10px]",
          ].join(" ")}
        >
          <p
            className={[
              "font-semibold text-[#0B4A87]",
              isMobile ? "text-[11px]" : "text-[13px]",
            ].join(" ")}
          >
            Asbestos Exposure Claims
          </p>

          <button
            type="button"
            onClick={onToggle}
            className={[
              "grid place-items-center rounded-[10px] bg-[#0B4A87]",
              isMobile ? "h-9 w-9 rounded-[12px]" : "h-8 w-8",
            ].join(" ")}
          >
            <span
              className={[
                "font-black leading-none text-white",
                isMobile ? "text-[14px]" : "text-[14px]",
              ].join(" ")}
            >
              ˄
            </span>
          </button>
        </div>

        <div className="h-px w-full bg-[#E6E9EF]" />

        {/* Options */}
        <div className="py-2">
          {LAWSUIT_OPTIONS.map((item) => {
            const isActive = item === selected;

            return (
              <button
                key={item}
                type="button"
                onClick={() => {
                  onSelect(item);
                  onToggle();
                }}
                className={[
                  "w-full text-left",
                  "flex items-center justify-between px-4 py-3",
                  "transition-colors",
                  "hover:bg-[#0B4A87]/5",
                ].join(" ")}
              >
                <p
                  className={[
                    "font-medium text-[#0B4A87]",
                    isMobile ? "text-[11px]" : "text-[13px]",
                  ].join(" ")}
                >
                  {item}
                </p>

                {isActive ? (
                  <div className="grid h-5 w-5 place-items-center rounded-[6px] bg-[#0B4A87]">
                    <span className="text-[11px] font-black text-white">✓</span>
                  </div>
                ) : (
                  <div className="h-5 w-5" />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
