import Image from "next/image";

export default function OurMission() {
  return (
    <section className="relative w-full lg:mt-15">
      
      {/*  MOBILE ( < lg ) */}
      
      <div className="block lg:hidden px-[18px] -pt-[1px] pb-[28px]">
        <div className="relative w-full rounded-[26px] bg-[#EFF2F5] overflow-hidden">
          {/* Thin Bars (mobile) */}
          <div className="pointer-events-none absolute right-[10px] top-[10px] opacity-95">
            <Image
              src="/assets/our-mission/Bars.png"
              alt="Bars decoration"
              width={70}
              height={260}
              className="w-[30px] h-auto object-contain"
              priority
            />
          </div>

          {/* Content */}
          <div className="relative px-[18px] pt-[20px] pb-[20px]">
            <h2 className="font-serif text-[32px] leading-[1.05] font-semibold text-[#004E97]">
              Our Mission
            </h2>

            <p className="mt-[12px] text-[12px] leading-[18px] text-[#2E6DA4] opacity-90 max-w-[290px]">
              Free, confidential case reviews. Serving all 35 states. No fees
              unless you win. Your Path To Justice Starts Here. C2P connects
              victims with the legal support they need. We provide tailored
              connections, empower client voices, and transform legal challenges
              into clear paths toward resolution.
            </p>

            {/* About Us button (mobile) */}
            <div className="mt-[16px]">
              <button
                className="
                  group
                  flex items-center justify-between
                  w-[200px] h-[58px]
                  rounded-[18px]
                  bg-[#FFB400]
                  pl-[22px] pr-[14px]
                  shadow-[0px_10px_22px_rgba(0,0,0,0.12)]
                "
              >
                <span className="text-[13px] font-medium text-[#004E97]">
                  About Us
                </span>

                <span
                  className="
                    flex items-center justify-center
                    w-[40px] h-[40px]
                    rounded-[12px]
                    bg-[#004E97]
                    transition-transform duration-200 ease-out
                    group-hover:scale-[1.06]
                    active:scale-[0.98]
                  "
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M7 17L17 7"
                      stroke="white"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                    />
                    <path
                      d="M9 7H17V15"
                      stroke="white"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </button>
            </div>

            {/* Couple image (mobile, faded behind) */}
            <div className="pointer-events-none absolute right-[-20px] bottom-[-10px] opacity-35">
              <Image
                src="/assets/our-mission/couple.png"
                alt="Couple"
                width={250}
                height={210}
                className="w-[250px] h-auto object-contain"
                priority
              />
            </div>
          </div>
        </div>
      </div>

      
      {/* ✅ DESKTOP ( lg+ ) */}
      
      <div className="relative hidden lg:block w-screen max-w-none">
        {/* Grey masked shape */}
        <div
          className="
            relative
            h-[542px]
            bg-[#EFF2F5]
            overflow-hidden
            w-[calc(100vw+200px)]
            -ml-[220px]
          "
          style={{
            WebkitMaskImage: "url(/assets/our-mission/RectangleOm.svg)",
            maskImage: "url(/assets/our-mission/RectangleOm.svg)",
            WebkitMaskRepeat: "no-repeat",
            maskRepeat: "no-repeat",
            WebkitMaskSize: "1440px 542px",
            maskSize: "1440px 542px",
            WebkitMaskPosition: "top right",
            maskPosition: "top right",
          }}
        >
          {/* Content overlay INSIDE shape */}
          <div className="absolute inset-0">
            {/* Left text */}
            <div className="absolute left-[340px] top-[90px] w-[560px]">
              <h2 className="font-serif text-[64px] leading-[1.05] font-semibold text-[#004E97]">
                Our Mission
              </h2>

              <p className="mt-[18px] text-[14px] leading-[22px] text-[#2E6DA4] opacity-90 max-w-[460px]">
                Free, confidential case reviews. Serving all 35 states. No fees
                unless you win. Your Path To Justice Starts Here. C2P connects
                victims with the legal support they need. We provide tailored
                connections, empower client voices, and transform legal
                challenges into clear paths toward resolution.
              </p>
            </div>

            {/* Couple image (faded) */}
            <div className="absolute right-[240px] bottom-[0px] w-[420px]">
              <Image
                src="/assets/our-mission/couple.png"
                alt="Our Mission Couple"
                width={420}
                height={340}
                className="w-full h-auto opacity-45"
                priority
              />
            </div>
          </div>
        </div>

        {/* Blocks OUTSIDE mask */}
        <div className="pointer-events-none absolute right-[100px] top-0 z-20 h-[542px]">
          <Image
            src="/assets/our-mission/blocks.png"
            alt="Blocks decoration"
            width={260}
            height={542}
            className="h-[542px] w-auto object-contain"
            priority
          />
        </div>

        {/* About Us button OUTSIDE mask */}
        <div className="absolute left-[120px] bottom-[26px] z-30">
          <button
            className="
              group
              flex items-center justify-between
              w-[240px] h-[72px]
              rounded-[22px]
              bg-[#FFB400]
              pl-[32px] pr-[20px]
              shadow-[0px_10px_22px_rgba(0,0,0,0.12)]
            "
          >
            <span className="text-[15px] font-medium text-[#004E97]">
              About Us
            </span>

            <span
              className="
                flex items-center justify-center
                w-[48px] h-[48px]
                rounded-[14px]
                bg-[#004E97]
                transition-transform duration-200 ease-out
                group-hover:scale-[1.06]
                active:scale-[0.98]
              "
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <path
                  d="M7 17L17 7"
                  stroke="white"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
                <path
                  d="M9 7H17V15"
                  stroke="white"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
