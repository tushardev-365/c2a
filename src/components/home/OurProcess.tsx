"use client";

import Container from "@/components/layout/Container";

export default function OurProcess() {
  return (
    <section className="relative w-full bg-white pt-6 pb-16 lg:py-1">
      <Container>
        
        {/*  HEADER (Desktop) */}
        
        <div className="hidden items-start justify-between gap-10 lg:flex">
          <div>
            <h2 className="font-serif text-[56px] font-light leading-[1] text-[#0B4A87]">
              Our Process
            </h2>

            <p className="mt-2 max-w-[720px] text-[14px] leading-[1.6] text-[#4B78A6]">
              Get your free, no-obligation case review today. We serve all
              states, and you pay only if you win.
            </p>
          </div>

          {/* CTA Button */}
          <button
            type="button"
            className={[
              "group relative shrink-0",
              "flex items-center gap-4",
              "rounded-[18px] bg-[#FFB800]",
              "px-6 py-4",
              "shadow-[0_18px_40px_rgba(0,0,0,0.16)]",
            ].join(" ")}
          >
            <span className="text-left text-[14px] font-semibold leading-[1.2] text-[#0B4A87]">
              Start My Free
              <br />
              Case Review
            </span>

            <span
              className={[
                "grid h-[44px] w-[44px] place-items-center",
                "rounded-[12px] bg-[#0B4A87]",
                "shadow-[0_14px_28px_rgba(0,0,0,0.18)]",
                "transition-transform duration-200 group-hover:scale-[1.04]",
              ].join(" ")}
              aria-hidden="true"
            >
              <span className="text-[22px] font-black text-[#FFB800]">↗</span>
            </span>
          </button>
        </div>

        
        {/*  HEADER (Mobile) */}
        
        <div className="block lg:hidden">
          <h2 className="font-serif text-[40px] font-semibold leading-[1] text-[#0B4A87]">
            Our Process
          </h2>

          <p className="mt-3 max-w-[360px] text-[16px] font-light leading-[1.35] text-[#4B78A6]">
            Get your free, no-obligation case review today. We serve all states,
            and you pay only if you win.
          </p>

          <button
            type="button"
            className={[
              "mt-6 inline-flex items-center gap-4",
              "rounded-[18px] bg-[#FFB800]",
              "px-6 py-4",
              "shadow-[0_18px_40px_rgba(0,0,0,0.16)]",
            ].join(" ")}
          >
            <span className="text-left text-[16px] font-semibold leading-[1.2] text-[#0B4A87]">
              Start My Free Case Review
            </span>

            <span
              className={[
                "grid h-[42px] w-[42px] place-items-center",
                "rounded-[12px] bg-[#0B4A87]",
                "shadow-[0_14px_28px_rgba(0,0,0,0.18)]",
              ].join(" ")}
              aria-hidden="true"
            >
              <span className="text-[22px] font-black text-[#FFB800]">↗</span>
            </span>
          </button>
        </div>

        
        {/*  GRID (Desktop) */}
        
        <div className="mt-10 hidden grid-cols-12 gap-6 lg:grid">
          {/* Row 1 */}
          <ProcessStepCard
            number="01"
            title="Start Here"
            subtitle="Quick and easy."
            className="col-span-5"
          />

          <ImageCard
            className="col-span-3"
            imageSrc="/assets/our-process/judge.png"
            alt="Judge"
          />

          <ImageCard
            className="col-span-4"
            imageSrc="/assets/our-process/handshake.png"
            alt="Handshake"
          />

          {/* Row 2 */}
          <ImageCard
            className="col-span-4"
            imageSrc="/assets/our-process/doctor.png"
            alt="Doctor"
          />

          <ProcessStepCard
            number="02"
            title="Expert Attorney"
            subtitle="A specialist in your type of claim."
            className="col-span-5"
          />

          <ImageCard
            className="col-span-3"
            imageSrc="/assets/our-process/gavel.png"
            alt="Gavel"
          />

          {/* Row 3 */}
          <ImageCard
            className="col-span-3"
            imageSrc="/assets/our-process/scales.png"
            alt="Scales"
          />

          <ImageCard
            className="col-span-4"
            imageSrc="/assets/our-process/claim.png"
            alt="Claim"
          />

          <ProcessStepCard
            number="03"
            title="File Your Claim"
            subtitle="You only pay if you win."
            className="col-span-5"
          />
        </div>

        
        {/*  GRID (Mobile) */}
        
        
        <div className="mt-10 flex flex-col gap-[12px] lg:hidden">
          {/* Row 1 */}
          <div className="mx-auto flex w-[358px] gap-[10px]">
            <ProcessStepCard
              number="01"
              title="Start Here"
              subtitle="Quick and easy."
              className="w-[210px]"
              variant="mobile"
            />

            <ImageCard
              className="w-[138px]"
              imageSrc="/assets/our-process/judgem.png"
              alt="Judge"
              variant="mobile"
            />
          </div>

          {/* Row 2 */}
          <div className="mx-auto flex w-[358px] gap-[10px]">
            <ImageCard
              className="w-[138px]"
              imageSrc="/assets/our-process/doctorm.png"
              alt="Doctor"
              variant="mobile"
            />

            <ProcessStepCard
              number="02"
              title="Expert Attorney"
              subtitle="A specialist in your type of claim."
              className="w-[210px]"
              variant="mobile"
            />
          </div>

          {/* Row 3 */}
          <div className="mx-auto flex w-[358px] gap-[10px]">
            <ProcessStepCard
              number="03"
              title="File Your Claim"
              subtitle="You only pay if you win."
              className="w-[210px]"
              variant="mobile"
            />

            <ImageCard
              className="w-[138px]"
              imageSrc="/assets/our-process/scalesm.png"
              alt="Scales"
              variant="mobile"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}

/*  Components  */

function ImageCard({
  className = "",
  imageSrc,
  alt,
  variant = "desktop",
}: {
  className?: string;
  imageSrc: string;
  alt: string;
  variant?: "desktop" | "mobile";
}) {
  return (
    <div
      className={[
        "group relative overflow-hidden rounded-[18px] bg-[#EEF2F6]",
        "shadow-[0_14px_30px_rgba(0,0,0,0.10)]",
        variant === "desktop" ? "h-[220px]" : "h-[98px]",
        className,
      ].join(" ")}
    >
      <img
        src={imageSrc}
        alt={alt}
        className={[
          "h-full w-full object-cover",
          "transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]",
          "group-hover:scale-[1.18]",
        ].join(" ")}
      />
    </div>
  );
}

function ProcessStepCard({
  className = "",
  number,
  title,
  subtitle,
  variant = "desktop",
}: {
  className?: string;
  number: string;
  title: string;
  subtitle: string;
  variant?: "desktop" | "mobile";
}) {
  return (
    <div
      className={[
        "group relative overflow-hidden rounded-[18px]",
        "shadow-[0_14px_30px_rgba(0,0,0,0.14)]",
        variant === "desktop" ? "h-[220px]" : "h-[98px]",
        className,
      ].join(" ")}
      style={{ background: "#004E97" }}
    >
      {/* Inner glass panel */}
      <div
        className={[
          "absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2",
          variant === "desktop"
            ? "w-[calc(100%-56px)] h-[162px]"
            : "w-[calc(100%-26px)] h-[70px]",
          "rounded-[16px]",
          "bg-white/10 backdrop-blur-[18px]",
          "ring-1 ring-white/25",
          "shadow-[inset_0_1px_0_rgba(255,255,255,0.25)]",
          variant === "desktop" ? "gap-6 px-6" : "gap-3 px-4",
          "flex items-center",
          "transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)]",
          "group-hover:bg-white/18",
          "group-hover:ring-white/40",
          "group-hover:shadow-[0_22px_55px_rgba(0,0,0,0.25),inset_0_1px_0_rgba(255,255,255,0.35)]",
          "group-hover:scale-[1.06]",
        ].join(" ")}
      >
        {/* Number Circle */}
        <div
          className={[
            "grid place-items-center rounded-full bg-[#FFB800]",
            variant === "desktop" ? "h-[62px] w-[62px]" : "h-[38px] w-[38px]",
          ].join(" ")}
        >
          <span
            className={[
              "font-serif font-light leading-none text-[#0B4A87]",
              variant === "desktop" ? "text-[26px]" : "text-[16px]",
            ].join(" ")}
          >
            {number}
          </span>
        </div>

        {/* Text */}
        <div className="min-w-0">
          <p
            className={[
              "font-serif font-semibold leading-[1] text-white",
              variant === "desktop" ? "text-[22px]" : "text-[14px]",
            ].join(" ")}
          >
            {title}
          </p>
          <p
            className={[
              "mt-[6px] leading-[1.1] text-white/80",
              variant === "desktop" ? "text-[13px]" : "text-[10px]",
            ].join(" ")}
          >
            {subtitle}
          </p>
        </div>
      </div>
    </div>
  );
}
