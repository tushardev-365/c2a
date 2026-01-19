"use client";

import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import Container from "@/components/layout/Container";

const FILTERS = ["Toxic Exposure", "Group Litigation", "Wounds"] as const;

type FilterType = (typeof FILTERS)[number];

type LawsuitCard = {
  id: string;
  title: string;
  imageSrc: string;
};

const CARDS_BY_FILTER: Record<FilterType, LawsuitCard[]> = {
  "Toxic Exposure": [
    {
      id: "pantac-cancer",
      title: "Pantac Cancer\nLawsuit",
      imageSrc: "/assets/legal-solutions/cards/pantac.svg",
    },
    {
      id: "faraquat",
      title: "Faraquat\nLawsuit",
      imageSrc: "/assets/legal-solutions/cards/faraquat.svg",
    },
    {
      id: "bernia-mesh",
      title: "Bernia\nMesh Lawsuit",
      imageSrc: "/assets/legal-solutions/cards/bernia.svg",
    },
    {
      id: "ivc-filter",
      title: "IVC Filter\nLawsuit",
      imageSrc: "/assets/legal-solutions/cards/ivc.svg",
    },
  ],

  "Group Litigation": [
    {
      id: "class-action",
      title: "Class Action\nLawsuit",
      imageSrc: "/assets/legal-solutions/cards/cal.png",
    },
    {
      id: "mass-tort",
      title: "Mass Tort\nLawsuit",
      imageSrc: "/assets/legal-solutions/cards/mtl.png",
    },
    {
      id: "product-liability",
      title: "Product Liability\nLawsuit",
      imageSrc: "/assets/legal-solutions/cards/pll.png",
    },
    {
      id: "defective-drug",
      title: "Defective Drug\nLawsuit",
      imageSrc: "/assets/legal-solutions/cards/ddl.png",
    },
  ],

  Wounds: [
    {
      id: "slip-fall",
      title: "Slip & Fall\nLawsuit",
      imageSrc: "/assets/legal-solutions/cards/sfl.png",
    },
    {
      id: "medical-negligence",
      title: "Medical Negligence\nLawsuit",
      imageSrc: "/assets/legal-solutions/cards/mnl.png",
    },
    {
      id: "wrongful-death",
      title: "Wrongful Death\nLawsuit",
      imageSrc: "/assets/legal-solutions/cards/wdl.png",
    },
    {
      id: "workplace-injury",
      title: "Workplace Injury\nLawsuit",
      imageSrc: "/assets/legal-solutions/cards/wil.png",
    },
  ],
};

const WIDTH_SCALE = 1.06;
const SHIFT_X_PX = 25;
const RIGHT_BLEED_PX = 200;
const CARDS_GAP_PX = 54;

// Mobile carousel sizing 
const MOBILE_CARD_WIDTH = 287.43;
const MOBILE_CARDS_GAP = 22;
const MOBILE_STEP = MOBILE_CARD_WIDTH + MOBILE_CARDS_GAP;

export default function LegalSolutions() {
  const [activeFilter, setActiveFilter] = useState<FilterType>("Toxic Exposure");

  // Smooth card switching
  const [displayFilter, setDisplayFilter] = useState<FilterType>("Toxic Exposure");
  const [isChanging, setIsChanging] = useState(false);

  //  derived cards
  const visibleCards = CARDS_BY_FILTER[displayFilter];

  // mobile carousel state
  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const maxIndex = useMemo(() => visibleCards.length - 1, [visibleCards.length]);

  const clampIndex = (idx: number) => {
    return Math.max(0, Math.min(maxIndex, idx));
  };

  const scrollToIndex = (idx: number) => {
    const el = scrollerRef.current;
    if (!el) return;

    const safeIdx = clampIndex(idx);
    el.scrollTo({
      left: safeIdx * MOBILE_STEP,
      behavior: "smooth",
    });
  };

  const updateIndexFromScroll = () => {
    const el = scrollerRef.current;
    if (!el) return;

    const idx = Math.round(el.scrollLeft / MOBILE_STEP);
    setActiveIndex(clampIndex(idx));
  };

  const onMobileScroll = () => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      updateIndexFromScroll();
    });
  };

  useEffect(() => {
    updateIndexFromScroll();

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Smooth “fade out -> change - fade in”
  useEffect(() => {
    if (activeFilter === displayFilter) return;

    setIsChanging(true);

    const t1 = window.setTimeout(() => {
      setDisplayFilter(activeFilter);

      // reset mobile index/scroll after data switches
      setActiveIndex(0);
      const el = scrollerRef.current;
      if (el) el.scrollTo({ left: 0, behavior: "auto" });

      const t2 = window.setTimeout(() => {
        setIsChanging(false);
      }, 90);

      return () => window.clearTimeout(t2);
    }, 140);

    return () => window.clearTimeout(t1);
  }, [activeFilter, displayFilter]);

  
  // Sliding highlight for Filters (DESKTOP + MOBILE)
  
  const desktopPillRef = useRef<HTMLDivElement | null>(null);
  const mobilePillRef = useRef<HTMLDivElement | null>(null);

  const [desktopHighlight, setDesktopHighlight] = useState({ left: 0, width: 0 });
  const [mobileHighlight, setMobileHighlight] = useState({ left: 0, width: 0 });

  const updateHighlight = () => {
    // desktop
    if (desktopPillRef.current) {
      const activeBtn = desktopPillRef.current.querySelector<HTMLButtonElement>(
        `[data-filter="${activeFilter}"]`
      );
      if (activeBtn) {
        setDesktopHighlight({
          left: activeBtn.offsetLeft,
          width: activeBtn.offsetWidth,
        });
      }
    }

    // mobile
    if (mobilePillRef.current) {
      const activeBtn = mobilePillRef.current.querySelector<HTMLButtonElement>(
        `[data-filter="${activeFilter}"]`
      );
      if (activeBtn) {
        setMobileHighlight({
          left: activeBtn.offsetLeft,
          width: activeBtn.offsetWidth,
        });
      }
    }
  };

  useLayoutEffect(() => {
    updateHighlight();
    
  }, [activeFilter]);

  useEffect(() => {
    const onResize = () => updateHighlight();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
    
  }, []);

  return (
    <section id="legal-solutions" className="relative -mt-49 w-full bg-white lg:mt-16">
      {/* DESKTOP masked background only (hidden on mobile) */}
      <div
        className="pointer-events-none absolute left-1/2 top-0 hidden h-[666px] -translate-x-1/2 overflow-visible lg:block"
        style={{ width: `calc(100vw + ${RIGHT_BLEED_PX}px)` }}
      >
        <div
          className="h-full w-full origin-center"
          style={{
            transform: `translateX(${SHIFT_X_PX}px) scaleX(${WIDTH_SCALE})`,
            background: "#0B4A87",
            WebkitMaskImage: "url(/assets/legal-solutions/RectangleLS.svg)",
            maskImage: "url(/assets/legal-solutions/RectangleLS.svg)",
            WebkitMaskRepeat: "no-repeat",
            maskRepeat: "no-repeat",
            WebkitMaskPosition: "center top",
            maskPosition: "center top",
            WebkitMaskSize: "100% 100%",
            maskSize: "100% 100%",
          }}
        />
      </div>

      {/*MOBILE plain blue background */}
      <div className="absolute inset-x-0 top-0 h-[666px] bg-[#0B4A87] lg:hidden" />

      <Container>
        <div className="relative py-10">
          <div className="relative mx-auto w-full max-w-[1380px]">
            <div className="relative isolate w-full">
              
              {/* DESKTOP */}
              
              <div className="absolute inset-0 z-10 hidden px-[74px] pt-[46px] lg:block">
                <h2 className="font-serif text-[56px] font-light leading-[1] text-[#FFB800]">
                  Legal Solutions
                </h2>

                {/* Desktop Filters with sliding highlight */}
                <div className="mt-[16px]">
                  <div
                    ref={desktopPillRef}
                    className={[
                      "relative inline-flex items-center gap-[12px] rounded-full",
                      "px-[12px] py-[10px]",
                      "bg-white/10 backdrop-blur-[18px]",
                      "ring-1 ring-white/30",
                      "shadow-[0_18px_40px_rgba(0,0,0,0.18)]",
                      "shadow-[inset_0_1px_0_rgba(255,255,255,0.35)]",
                    ].join(" ")}
                  >
                    {/* Sliding highlight */}
                    <span
                      className="absolute top-[10px] bottom-[10px] rounded-full bg-[#FFB800] transition-all duration-300 ease-out"
                      style={{
                        left: desktopHighlight.left,
                        width: desktopHighlight.width,
                      }}
                    />

                    {FILTERS.map((filter) => {
                      const isActive = activeFilter === filter;

                      return (
                        <button
                          key={filter}
                          type="button"
                          data-filter={filter}
                          onClick={() => setActiveFilter(filter)}
                          className={[
                            "relative z-10 h-[46px] rounded-full px-[22px]",
                            "text-[18px] font-semibold leading-none",
                            "transition-colors duration-200",
                            isActive ? "text-[#0B4A87]" : "text-white",
                          ].join(" ")}
                        >
                          {filter}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Desktop cards smooth change */}
                <div
                  className={[
                    "mt-[26px] flex items-start transition-all duration-300 ease-out",
                    isChanging ? "opacity-0 translate-y-[6px]" : "opacity-100 translate-y-0",
                  ].join(" ")}
                  style={{ gap: `${CARDS_GAP_PX}px` }}
                >
                  {visibleCards.map((card) => (
                    <div
                      key={card.id}
                      className="group relative w-[280px] shrink-0 overflow-hidden rounded-[22px]"
                    >
                      <div className="relative aspect-[280/365] w-[280px] overflow-hidden rounded-[22px]">
                        <img src={card.imageSrc} alt="" className="h-full w-full object-cover" />

                        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />

                        <div className="absolute bottom-5 left-5">
                          <p className="whitespace-pre-line font-serif text-[20px] font-semibold leading-[1.1] text-white drop-shadow-[0_6px_16px_rgba(0,0,0,0.55)]">
                            {card.title}
                          </p>
                        </div>

                        <div className="absolute left-0 top-0 z-20 translate-x-[224px] translate-y-[6px]">
                          <button
                            type="button"
                            className={[
                              "grid h-[54px] w-[54px] place-items-center rounded-[18px]",
                              "bg-white/12 backdrop-blur-[18px]",
                              "ring-1 ring-white/25",
                              "shadow-[0_18px_45px_rgba(0,0,0,0.25)]",
                              "shadow-[inset_0_1px_0_rgba(255,255,255,0.32)]",
                              "transition-transform duration-200 hover:scale-[1.04]",
                            ].join(" ")}
                            aria-label={`View ${card.id}`}
                          >
                            <span className="text-[28px] font-black text-[#FFB800]">↗</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              
              {/* MOBILE */}
              
              <div className="relative z-10 block lg:hidden">
                <div className="px-[22px] pt-[34px]">
                  <h2 className="font-serif text-[40px] font-light leading-[1] text-[#FFB800]">
                    Legal Solutions
                  </h2>

                  {/* Mobile Filters with sliding highlight */}
                  <div className="mt-[18px]">
                    <div
                      ref={mobilePillRef}
                      className={[
                        "relative inline-flex w-fit items-center rounded-full",
                        "px-[10px] py-[8px]",
                        "bg-white/10 backdrop-blur-[18px]",
                        "ring-1 ring-white/30",
                        "shadow-[0_18px_40px_rgba(0,0,0,0.18)]",
                        "shadow-[inset_0_1px_0_rgba(255,255,255,0.35)]",
                        "gap-[8px]",
                        "-translate-x-[35px]",
                      ].join(" ")}
                    >
                      {/* Sliding highlight */}
                      <span
                        className="absolute top-[8px] bottom-[8px] rounded-full bg-[#FFB800] transition-all duration-300 ease-out"
                        style={{
                          left: mobileHighlight.left,
                          width: mobileHighlight.width,
                        }}
                      />

                      {FILTERS.map((filter) => {
                        const isActive = activeFilter === filter;

                        return (
                          <button
                            key={filter}
                            type="button"
                            data-filter={filter}
                            onClick={() => setActiveFilter(filter)}
                            className={[
                              "relative z-10 h-[38px] rounded-full px-[14px]",
                              "text-[13px] font-semibold leading-none whitespace-nowrap",
                              "transition-colors duration-200",
                              isActive ? "text-[#0B4A87]" : "text-white",
                            ].join(" ")}
                          >
                            {filter}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Mobile cards smooth fade on change */}
                <div
                  className={[
                    "mt-[22px] transition-all duration-300 ease-out",
                    isChanging ? "opacity-0 translate-y-[6px]" : "opacity-100 translate-y-0",
                  ].join(" ")}
                >
                  <div
                    ref={scrollerRef}
                    onScroll={onMobileScroll}
                    className={[
                      "flex items-start gap-[22px] overflow-x-auto",
                      "px-[22px]",
                      "snap-x snap-mandatory",
                      "[-webkit-overflow-scrolling:touch]",
                      "[scrollbar-width:none]",
                      "[&::-webkit-scrollbar]:hidden",
                    ].join(" ")}
                  >
                    {visibleCards.map((card) => (
                      <div
                        key={card.id}
                        className={[
                          "relative shrink-0 overflow-hidden rounded-[22px]",
                          "w-[287.43px]",
                          "snap-start",
                        ].join(" ")}
                      >
                        <div className="relative aspect-[287.43/365] w-[287.43px] overflow-hidden rounded-[22px]">
                          <img src={card.imageSrc} alt="" className="h-full w-full object-cover" />

                          <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />

                          <div className="absolute bottom-5 left-5">
                            <p className="whitespace-pre-line font-serif text-[22px] font-semibold leading-[1.1] text-white drop-shadow-[0_6px_16px_rgba(0,0,0,0.55)]">
                              {card.title}
                            </p>
                          </div>

                          <div className="absolute right-4 top-4 z-20">
                            <button
                              type="button"
                              className={[
                                "grid h-[54px] w-[54px] place-items-center rounded-[18px]",
                                "bg-white/12 backdrop-blur-[18px]",
                                "ring-1 ring-white/25",
                                "shadow-[0_18px_45px_rgba(0,0,0,0.25)]",
                                "shadow-[inset_0_1px_0_rgba(255,255,255,0.32)]",
                              ].join(" ")}
                              aria-label={`View ${card.id}`}
                            >
                              <span className="text-[28px] font-black text-[#FFB800]">↗</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Dots */}
                  <div className="mt-[22px] flex items-center justify-center gap-[6px]">
                    {visibleCards.map((card, idx) => {
                      const isActive = idx === activeIndex;

                      return (
                        <button
                          key={card.id}
                          type="button"
                          onClick={() => scrollToIndex(idx)}
                          aria-label={`Go to slide ${idx + 1}`}
                          className={[
                            "transition-all duration-200",
                            isActive
                              ? "h-[5px] w-[30px] rounded-full bg-[#FFB800]"
                              : "h-[6px] w-[6px] rounded-full bg-white/80",
                          ].join(" ")}
                        />
                      );
                    })}
                  </div>
                </div>

                <div className="h-[30px]" />
              </div>
            </div>

            <div className="h-[40px] lg:h-[666px]" />
          </div>
        </div>
      </Container>
    </section>
  );
}
