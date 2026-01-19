"use client";

import { useState } from "react";
import Container from "@/components/layout/Container";
import Button from "@/components/ui/Button";
import NavItem from "@/components/layout/header/NavItem";
import MobileMenuPanel from "@/components/layout/header/MobileMenuPanel";
import Image from "next/image";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-[999] w-full bg-white/25 backdrop-blur-md">
      <Container>
        
        <div className="relative py-5">
          <div className="rounded-2xl bg-white px-6 py-4 shadow-[0_10px_30px_rgba(0,0,0,0.08)]">
            <div className="flex items-center justify-between">
              {/* Left: Logo */}
                <div className="flex items-center gap-3">
                  <Image
                    src="/assets/logo.png"
                    alt="Logo"
                    width={40}
                    height={40}
                    className="h-10 w-10 object-contain"
                    priority
                  />
                </div>


              {/* Desktop Nav */}
              <nav className="hidden items-center gap-10 lg:flex">
                <NavItem label="Home" active />
                <NavItem label="About Us" />
                <NavItem label="Mass Tort" hasDropdown />
                <NavItem label="Class Action" hasDropdown />
                <NavItem label="Personal Injury" hasDropdown />
                <NavItem label="Blogs" />
                <NavItem label="Contact Us" />
              </nav>

              {/* Right: Phone button (desktop only) + Burger */}
              <div className="flex items-center gap-3">
                {/* Desktop ONLY */}
                <Button variant="navPhone" className="!hidden lg:!inline-flex">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#FFB800] text-[14px]">
                    📞
                  </span>
                  <span className="text-[15px] font-semibold">
                    (888) 202-1350
                  </span>
                </Button>

                {/* Mobile menu button */}
                <button
                  type="button"
                  onClick={() => setMenuOpen((v) => !v)}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white shadow-[0_6px_18px_rgba(0,0,0,0.10)] lg:hidden"
                  aria-label="Open menu"
                >
                  <span className="text-xl text-[#0B4A87]">
                    {menuOpen ? "✕" : "☰"}
                  </span>
                </button>
              </div>
            </div>
          </div>
          <MobileMenuPanel menuOpen={menuOpen} onClose={() => setMenuOpen(false)} />
        </div>
      </Container>
    </header>
  );
}
