"use client";

import { useState } from "react";
import Button from "@/components/ui/Button";
import MaskedShape from "@/components/ui/MaskedShape";
import AsbestosDropdown from "./AsbestosDropdown";
import SettlementGraph from "./SettlementGraph";
import CaseSummaryCards from "./CaseSummaryCards";
import ServiceCards from "./ServiceCards";
import ScrollDownButtonDesktop from "./ScrollDownButtonDesktop";
import { ASSETS, LAWSUIT_OPTIONS } from "@/lib/hero-constants";

export default function HeroDesktop() {
  const [aecOpen, setAecOpen] = useState(false);

  //selected lawsuit option for dropdown + graph
  const [selectedLawsuit, setSelectedLawsuit] = useState<
    (typeof LAWSUIT_OPTIONS)[number]
  >("Talcum Powder Lawsuit");

  return (
    <div className="hidden lg:block">
      <div className="py-6">
        <div className="relative mx-auto w-full max-w-[1328px]">
          <div className="relative w-full pt-[48.42%]">
            <div className="absolute inset-0">
              <div className="relative h-full w-full">
                {/* LEFT SHAPE (BLUE) */}
                <div className="absolute left-[-2.7%] top-0 h-full w-[67%]">
                  <MaskedShape
                    maskSrc={ASSETS.hero.desktopLeftMask}
                    className="relative h-full"
                  >
                    {/* Background layers */}
                    <div className="absolute inset-0">
                      <div className="absolute inset-0 bg-gradient-to-b from-[#0B4A87] via-[#0A5FB5] to-[#074C92]" />
                      <div className="absolute -right-[12%] top-[8%] h-[70%] w-[70%] rounded-full bg-white/10" />
                      <div className="absolute -left-[12%] bottom-[-20%] h-[70%] w-[70%] rounded-full bg-[#053B74]/60" />
                    </div>

                    {/* Video overlay */}
                    <div className="absolute inset-0 opacity-[0.08] mix-blend-screen">
                      <video
                        className="h-full w-full object-cover"
                        autoPlay
                        loop
                        muted
                        playsInline
                      >
                        <source src={ASSETS.hero.video} type="video/mp4" />
                      </video>
                    </div>

                    {/* Content */}
                    <div className="relative z-10 h-full px-[7%] py-[9%] text-white">
                      <h1 className="font-serif text-[clamp(40px,4.8vw,86px)] leading-[1.02] text-[#FFB800]">
                        Empowering
                        <br />
                        Justice,
                        <br />
                        Starting Now
                      </h1>

                      <p className="mt-[4.2%] max-w-[78%] text-[clamp(12px,1.1vw,15px)] leading-relaxed text-white/90">
                        Talk to an experienced attorney. Available in all
                        states. We only get paid if you win.
                      </p>

                      <div className="mt-[6.5%]">
                        <Button
                          variant="heroCta"
                          className="group gap-3 px-6 py-3 text-[clamp(12px,1.1vw,15px)] font-semibold"
                        >
                          Check if you Qualify
                          <span
                            className="
                              inline-flex h-9 w-9 items-center justify-center
                              rounded-full bg-[#0B4A87] text-white
                              transition-transform duration-200 ease-out
                              group-hover:scale-[1.06]
                              active:scale-[0.98]
                            "
                          >
                            ↗
                          </span>
                        </Button>
                      </div>
                    </div>
                  </MaskedShape>
                </div>

                {/* RIGHT SHAPE (LIGHT) */}
                <div className="absolute right-[-3%] top-0 h-full w-[56%]">
                  <MaskedShape
                    maskSrc={ASSETS.hero.desktopRightMask}
                    className="absolute inset-0"
                  >
                    {/* Background */}
                    <div className="absolute inset-0 bg-gradient-to-b from-[#F4F7FA] to-[#E7EDF4]" />

                    {/* Building image */}
                    <div className="pointer-events-none absolute bottom-[-400] left-0 right-0 z-[1]">
                      <img
                        src={ASSETS.hero.building}
                        alt=""
                        className="w-full select-none object-contain"
                        style={{
                          opacity: 0.62,
                          filter: "grayscale(1) brightness(1.25) contrast(0.9)",
                        }}
                      />
                    </div>

                    {/* Gradient overlay */}
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] h-[60%] bg-gradient-to-t from-[#E7EDF4] via-[#E7EDF4]/60 to-transparent" />
                  </MaskedShape>

                  {/* Content area */}
                  <div className="relative z-[20] h-full px-[25%] py-[6%] -translate-y-[2%] translate-x-[17%]">
                    {/* Asbestos Dropdown */}
                    <div className="relative z-[200]">
                      <AsbestosDropdown
                        isOpen={aecOpen}
                        onToggle={() => setAecOpen((v) => !v)}
                        selected={selectedLawsuit}
                        onSelect={setSelectedLawsuit}
                        variant="desktop"
                      />
                    </div>

                    {/* Settlement Graph */}
                    <div className="mt-[14px]">
                      <SettlementGraph
                        variant="desktop"
                        selected={selectedLawsuit}
                      />
                    </div>

                    {/* Case Summary Cards */}
                    <CaseSummaryCards />

                    {/* Service Cards (absolute positioned) */}
                    <ServiceCards />
                  </div>

                  {/* Scroll Button */}
                  <div className="absolute bottom-[6%] right-[2%] z-50 translate-x-[10%] translate-y-[55%]">
                    <ScrollDownButtonDesktop />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
