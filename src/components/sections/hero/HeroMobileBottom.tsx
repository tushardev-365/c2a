"use client";

import { useState } from "react";
import MaskedShape from "@/components/ui/MaskedShape";
import AsbestosDropdown from "./AsbestosDropdown";
import SettlementGraph from "./SettlementGraph";
import NavigationControls from "./NavigationControls";
import ScrollDownPillMobile from "./ScrollDownPillMobile";
import {
  MOBILE_SHAPE_W,
  MOBILE_WHITE_OVERLAP,
  MOBILE_WHITE_HEIGHT,
  MOBILE_AEC_TOP,
  MOBILE_AEC_RIGHT,
  MOBILE_GRAPH_TOP,
  MOBILE_GRAPH_LEFT,
  MOBILE_GRAPH_RIGHT,
  MOBILE_NAV_BOTTOM,
  MOBILE_NAV_LEFT,
  MOBILE_SCROLL_OUTSIDE_RIGHT,
  MOBILE_SCROLL_OUTSIDE_BOTTOM,
  ASSETS,
  LAWSUIT_OPTIONS,
} from "@/lib/hero-constants";

export default function HeroMobileBottom() {
  const [aecOpen, setAecOpen] = useState(false);

  // selected lawsuit option for dropdown + graph
  const [selectedLawsuit, setSelectedLawsuit] = useState<
    (typeof LAWSUIT_OPTIONS)[number]
  >("Talcum Powder Lawsuit");

  return (
    <div
      className="relative mx-auto"
      style={{
        width: MOBILE_SHAPE_W,
        marginTop: `${MOBILE_WHITE_OVERLAP}px`,
      }}
    >
      {/* White masked background */}
      <MaskedShape
        maskSrc={ASSETS.hero.mobileBottomMask}
        maskSize="96% 96%"
        maskSizeWebkit="96% 96%"
        height={MOBILE_WHITE_HEIGHT}
        className="relative w-full"
      >
        <div className="absolute inset-0 bg-[#F4F7FA]" />
      </MaskedShape>

      {/* Floating content layer */}
      <div className="absolute inset-0 z-[20]">
        {/* 1) Dropdown (top-right) */}
        <div
          className="absolute"
          style={{
            top: MOBILE_AEC_TOP,
            right: MOBILE_AEC_RIGHT,
            width: 192,
          }}
        >
          <AsbestosDropdown
            isOpen={aecOpen}
            onToggle={() => setAecOpen((v) => !v)}
            selected={selectedLawsuit}
            onSelect={setSelectedLawsuit}
            variant="mobile"
          />
        </div>

        {/* 2) Graph (center, scaled) */}
        <div
          className="absolute"
          style={{
            top: MOBILE_GRAPH_TOP,
            left: MOBILE_GRAPH_LEFT,
            right: MOBILE_GRAPH_RIGHT,
            transform: "scale(0.8)",
            transformOrigin: "top center",
          }}
        >
          <SettlementGraph variant="mobile" selected={selectedLawsuit} />
        </div>

        {/* 3) Navigation controls (bottom-left, scaled) */}
        <div
          className="absolute"
          style={{
            left: MOBILE_NAV_LEFT,
            bottom: MOBILE_NAV_BOTTOM,
            transform: "scale(0.65)",
            transformOrigin: "bottom left",
          }}
        >
          <NavigationControls />
        </div>
      </div>

      {/* Scroll pill (OUTSIDE white shape) */}
      <div
        className="absolute z-[50]"
        style={{
          right: MOBILE_SCROLL_OUTSIDE_RIGHT,
          bottom: MOBILE_SCROLL_OUTSIDE_BOTTOM,
          transform: "scale(0.65)",
          transformOrigin: "bottom right",
        }}
      >
        <ScrollDownPillMobile />
      </div>
    </div>
  );
}
