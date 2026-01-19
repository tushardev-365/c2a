"use client";

import Button from "@/components/ui/Button";
import NavItem from "@/components/layout/header/NavItem";

export default function MobileMenuPanel({
  menuOpen,
  onClose,
}: {
  menuOpen: boolean;
  onClose: () => void;
}) {
  return (
    <>
      {/* Overlay (smooth fade) */}
      <button
        type="button"
        aria-label="Close menu overlay"
        onClick={onClose}
        className={[
          "fixed inset-0 z-[998] bg-black/20 transition-opacity duration-200 lg:hidden",
          menuOpen ? "opacity-100" : "pointer-events-none opacity-0",
        ].join(" ")}
      />

      {/* Mobile Menu Panel (OVERLAY MODE, does NOT push content) */}
      <div
        className={[
          "absolute left-0 right-0 top-full z-[999] mt-3 overflow-hidden rounded-2xl bg-white shadow-[0_18px_50px_rgba(0,0,0,0.12)] lg:hidden",
          "transition-all duration-200 ease-out",
          menuOpen
            ? "max-h-[520px] translate-y-0 opacity-100"
            : "pointer-events-none max-h-0 -translate-y-2 opacity-0",
        ].join(" ")}
      >
        <div className="px-5 py-5">
          <div className="flex flex-col gap-4">
            <NavItem label="Home" active />
            <NavItem label="About Us" />

            {/* ✅ Mobile dropdown accordions */}
            <NavItem label="Mass Tort" hasDropdown mobileMode />
            <NavItem label="Class Action" hasDropdown mobileMode />
            <NavItem label="Personal Injury" hasDropdown mobileMode />

            <NavItem label="Blogs" />
            <NavItem label="Contact Us" />
          </div>

          {/* Mobile ONLY phone button */}
          <div className="mt-5 lg:hidden">
            <Button variant="navPhone" className="w-full justify-center">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#FFB800] text-[14px]">
                📞
              </span>
              <span className="text-[15px] font-semibold">(888) 202-1350</span>
            </Button>
          </div>
        </div>
      </div>
    </>
  );
}
