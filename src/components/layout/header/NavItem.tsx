"use client";

import { useMemo, useState } from "react";

type DropdownItem = {
  label: string;
  href?: string;
};

const DROPDOWN_MAP: Record<string, DropdownItem[]> = {
  "Mass Tort": [
    { label: "Toxic Exposure", href: "#" },
    { label: "Defective Drugs", href: "#" },
    { label: "Medical Device Injuries", href: "#" },
    { label: "Product Liability", href: "#" },
    { label: "Asbestos Exposure", href: "#" },
    { label: "Roundup / Herbicide Claims", href: "#" },
  ],
  "Class Action": [
    { label: "Consumer Fraud", href: "#" },
    { label: "Data Breach / Privacy", href: "#" },
    { label: "Employment / Wage Claims", href: "#" },
    { label: "Banking & Fees", href: "#" },
    { label: "False Advertising", href: "#" },
    { label: "Defective Products", href: "#" },
  ],
  "Personal Injury": [
    { label: "Slip & Fall", href: "#" },
    { label: "Workplace Injury", href: "#" },
    { label: "Medical Negligence", href: "#" },
    { label: "Wrongful Death", href: "#" },
    { label: "Car Accident", href: "#" },
    { label: "Premises Liability", href: "#" },
  ],
};

export default function NavItem({
  label,
  active,
  hasDropdown,
  mobileMode,
}: {
  label: string;
  active?: boolean;
  hasDropdown?: boolean;
  mobileMode?: boolean;
}) {
  const dropdownItems = useMemo(() => {
    return DROPDOWN_MAP[label] ?? [];
  }, [label]);

  const [mobileOpen, setMobileOpen] = useState(false);

  
  // MOBILE MODE (accordion)
  
  if (mobileMode && hasDropdown && dropdownItems.length > 0) {
    return (
      <div className="w-full">
        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          className={[
            "w-full",
            "inline-flex items-center justify-between",
            "text-[15px] font-medium transition",
            active ? "text-[#0B4A87]" : "text-[#2B6CB0]",
            "hover:text-[#0B4A87]",
          ].join(" ")}
        >
          <span className="inline-flex items-center gap-2">
            {label}
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-[#FFB800] shadow-sm">
              <span className="text-[10px] leading-none text-white">▼</span>
            </span>
          </span>

          <span
            className={[
              "text-[14px] text-[#0B4A87] transition-transform duration-200",
              mobileOpen ? "rotate-180" : "rotate-0",
            ].join(" ")}
          >
            ▾
          </span>
        </button>

        <div
          className={[
            "overflow-hidden transition-all duration-200 ease-out",
            mobileOpen ? "mt-3 max-h-[260px] opacity-100" : "max-h-0 opacity-0",
          ].join(" ")}
        >
          <div className="rounded-xl bg-[#0B4A87]/5 p-3">
            <div className="flex flex-col gap-2">
              {dropdownItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href ?? "#"}
                  className="rounded-lg px-3 py-2 text-[14px] font-medium text-[#0B4A87] hover:bg-[#0B4A87]/10"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  
  //  DESKTOP MODE (hover dropdown)
  
  if (hasDropdown && dropdownItems.length > 0) {
    return (
      <div className="group relative">
        {/*  Trigger */}
        <a
          href="#"
          className={[
            "inline-flex items-center gap-2 text-[15px] font-medium transition",
            active ? "text-[#0B4A87]" : "text-[#2B6CB0]",
            "hover:text-[#0B4A87]",
          ].join(" ")}
        >
          {label}
          <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-[#FFB800] shadow-sm">
            <span className="text-[10px] leading-none text-white">▼</span>
          </span>
        </a>

        {/*  Dropdown */}
        <div
          className={[
            "pointer-events-none absolute left-0 top-full z-[999]",
            "pt-3",
            "opacity-0 translate-y-1",
            "transition-all duration-200 ease-out",
            "group-hover:pointer-events-auto group-hover:opacity-100 group-hover:translate-y-0",
          ].join(" ")}
        >
          <div
            className={[
              "w-[260px] rounded-2xl bg-white p-3",
              "shadow-[0_18px_50px_rgba(0,0,0,0.12)]",
              "ring-1 ring-black/5",
            ].join(" ")}
          >
            <div className="flex flex-col">
              {dropdownItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href ?? "#"}
                  className={[
                    "rounded-xl px-3 py-[10px]",
                    "text-[14px] font-medium text-[#0B4A87]",
                    "hover:bg-[#0B4A87]/6",
                  ].join(" ")}
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  
  //  NORMAL LINK
  
  return (
    <a
      href="#"
      className={[
        "inline-flex items-center gap-2 text-[15px] font-medium transition",
        active ? "text-[#0B4A87]" : "text-[#2B6CB0]",
        "hover:text-[#0B4A87]",
      ].join(" ")}
    >
      {label}
    </a>
  );
}
