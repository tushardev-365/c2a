"use client";

import Image from "next/image";

export default function Bottom() {
  const handleReachOut = () => {
    const el = document.getElementById("enquiry");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }

    console.log("Enquiry form not found. Add id='enquiry' to the form section.");
  };

  const SocialSvg = ({ src, alt }: { src: string; alt: string }) => {
    return (
      <a
        href="#"
        aria-label={alt}
        className="
          inline-flex items-center justify-center
          transition-all duration-200 ease-out
          hover:scale-[1.06] hover:brightness-110
          active:scale-[0.98]
        "
      >
        <Image
          src={src}
          alt={alt}
          width={48}
          height={48}
          className="h-[48px] w-[48px] object-contain"
        />
      </a>
    );
  };

  return (
    <section className="relative w-full bg-white">
      
      {/* ✅ MOBILE (lg:hidden) */}
      
      <div className="relative w-full lg:hidden">
        {/* Top white space */}
        <div className="h-[70px] bg-white" />

        {/* Buildings strip (base must touch blue) */}
        <div className="relative w-full bg-white">
          <div className="relative h-[200px] w-full">
            <Image
              src="/assets/buildm.png"
              alt="Buildings skyline"
              fill
              priority
              className="object-contain object-bottom"
            />
          </div>

          {/* Floating card image */}
          <div className="absolute left-1/2 top-[100px] z-20 w-[330px] -translate-x-1/2">
            <Image
              src="/assets/busim.png"
              alt="Still have more questions?"
              width={330}
              height={160}
              className="h-auto w-full"
              priority
            />

            {/* Missing heading text (blue) */}
            <div className="pointer-events-none absolute left-1/2 top-[14px] w-full -translate-x-1/2 px-4 text-center">
              <h3 className="text-[18px] font-semibold leading-[22px] text-[#004E97]">
                Still Have More
                <br />
                Questions?
              </h3>
            </div>

            {/* Reach out button */}
            <div className="absolute left-1/2 top-[70px] -translate-x-1/2">
              <button
                type="button"
                className="h-[36px] rounded-full bg-[#F5A300] px-7 text-[12px] font-semibold text-black transition hover:brightness-110 active:scale-[0.98]"
                onClick={handleReachOut}
              >
                Reach out to us
              </button>
            </div>
          </div>
        </div>

        {/* Blue footer */}
        <footer className="relative w-full bg-[#004E97]">
          <div className="px-6 pb-8 pt-[95px]">
            {/* Paragraph */}
            <p className="mx-auto max-w-[320px] text-center text-[10px] leading-[14px] text-white/70">
              We link those harmed with premier U.S. attorneys specializing in
              mass tort, class action, and injury claims for redress.
            </p>

            {/* Link sections (2 columns) */}
            <div className="mt-8 grid grid-cols-2 gap-x-8 gap-y-8">
              {/* Explore */}
              <div>
                <h4 className="text-[11px] font-semibold tracking-[0.16em] text-[#F5A300]">
                  EXPLORE MORE
                </h4>
                <ul className="mt-4 space-y-2 text-[10.5px] text-white/90">
                  <li>
                    <a href="#" className="hover:text-white">
                      Homepage
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-white">
                      Company Info
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-white">
                      Reach Out
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-white">
                      Toxic Exposure
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-white">
                      Group Litigation
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-white">
                      Wound and Accident
                    </a>
                  </li>
                </ul>
              </div>

              {/* Exposure */}
              <div>
                <h4 className="text-[11px] font-semibold tracking-[0.16em] text-[#F5A300]">
                  EXPOSURE
                </h4>
                <ul className="mt-4 space-y-2 text-[10.5px] text-white/90">
                  <li>
                    <a href="#" className="hover:text-white">
                      Semaglutide Info
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-white">
                      Asbestos Cancer
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-white">
                      Glyphosate Cases
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-white">
                      Baby Powder Claim
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-white">
                      Birth Control Harm
                    </a>
                  </li>
                </ul>
              </div>

              {/* Litigation */}
              <div>
                <h4 className="text-[11px] font-semibold tracking-[0.16em] text-[#F5A300]">
                  LITIGATION
                </h4>
                <ul className="mt-4 space-y-2 text-[10.5px] text-white/90">
                  <li>
                    <a href="#" className="hover:text-white">
                      Taxi Assault Cases
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-white">
                      Pelvic Mesh Complications
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-white">
                      Digital Overuse Harm
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-white">
                      Gaming Disorder Help
                    </a>
                  </li>
                </ul>
              </div>

              {/* Wound */}
              <div>
                <h4 className="text-[11px] font-semibold tracking-[0.16em] text-[#F5A300]">
                  WOUND AND ACCIDENT
                </h4>
                <ul className="mt-4 space-y-2 text-[10.5px] text-white/90">
                  <li>
                    <a href="#" className="hover:text-white">
                      Abuse and Assault
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-white">
                      Vehicle Collisions
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-white">
                      Premises Liability
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-white">
                      Trucking Accidents
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            {/* Social */}
            <div className="mt-9">
              <h4 className="text-[11px] font-semibold tracking-[0.16em] text-[#F5A300]">
                SOCIAL
              </h4>

              {/* ✅ 4 icons top row + 3 bottom row */}
              <div className="mt-4 grid w-fit grid-cols-4 gap-x-5 gap-y-4">
                <SocialSvg src="/assets/linkedin.svg" alt="LinkedIn" />
                <SocialSvg src="/assets/tiktok.svg" alt="TikTok" />
                <SocialSvg src="/assets/yt.svg" alt="YouTube" />
                <SocialSvg src="/assets/butterfly.svg" alt="Butterfly" />

                <SocialSvg src="/assets/x.svg" alt="X" />
                <SocialSvg src="/assets/fb.svg" alt="Facebook" />
                <SocialSvg src="/assets/insta.svg" alt="Instagram" />
              </div>
            </div>

            {/* Bottom legal row */}
            <div className="mt-8 flex items-center justify-between text-[10px] text-white/60">
              <a href="#" className="hover:text-white/80">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-white/80">
                Disclaimer
              </a>
              <a href="#" className="hover:text-white/80">
                Sitemap
              </a>
            </div>

            <div className="mt-4 text-center text-[10px] text-white/50">
              © 2025 Connect2Attorney. All Rights Reserved.
            </div>
          </div>
        </footer>
      </div>

      
      {/* ✅ DESKTOP (hidden lg:block) */}
      
      <div className="relative hidden w-full lg:block">
        {/* Top whitespace */}
        <div className="h-[165px]" />

        {/* Skyline + floating card container */}
        <div className="relative w-full">
          {/* Skyline image */}
          <div className="relative h-[260px] w-full overflow-visible">
            <div className="absolute left-0 top-[-72px] h-[360px] w-full">
              <Image
                src="/assets/bottombuildings.png"
                alt="Buildings skyline"
                fill
                priority
                className="object-contain object-bottom"
              />
            </div>
          </div>

          {/* Floating business partners card */}
          <div className="pointer-events-none absolute left-1/2 top-[138px] z-30 w-[860px] -translate-x-1/2">
            <div className="relative">
              <Image
                src="/assets/businesspartners.svg"
                alt="Want to know more? Reach out to us"
                width={860}
                height={260}
                className="h-auto w-full select-none"
                priority
              />

              <div className="absolute left-[38px] top-[118px] h-[78px] w-[310px] rounded-full bg-[#EFF2F5]" />

              <div className="pointer-events-auto absolute left-[36px] top-[134px]">
                <button
                  type="button"
                  className="h-[54px] rounded-full bg-[#F5A300] px-10 text-[13px] font-semibold text-black transition hover:brightness-110 active:scale-[0.98]"
                  onClick={handleReachOut}
                >
                  Reach out to us
                </button>
              </div>
            </div>
          </div>

          {/* Blue Footer */}
          <footer className="relative z-10 w-full bg-[#004E97]">
            <div className="mx-auto w-full max-w-[1400px] px-10 pb-10 pt-[140px]">
              <div className="flex w-full items-start">
                <div className="w-[340px]">
                  <p className="max-w-[250px] text-[12px] leading-[18px] text-white/75">
                    We link those harmed with premier U.S. attorneys specializing
                    in mass tort, class action, and injury claims for redress.
                  </p>

                  {/* ✅ Social icons: 4 + 3 layout */}
                  <div className="mt-6">
                    <div className="grid w-fit grid-cols-4 gap-x-5 gap-y-4">
                      <SocialSvg src="/assets/linkedin.svg" alt="LinkedIn" />
                      <SocialSvg src="/assets/tiktok.svg" alt="TikTok" />
                      <SocialSvg src="/assets/yt.svg" alt="YouTube" />
                      <SocialSvg src="/assets/butterfly.svg" alt="Butterfly" />

                      <SocialSvg src="/assets/x.svg" alt="X" />
                      <SocialSvg src="/assets/fb.svg" alt="Facebook" />
                      <SocialSvg src="/assets/insta.svg" alt="Instagram" />
                    </div>
                  </div>
                </div>

                <div className="ml-[110px] flex-1">
                  <div className="grid grid-cols-4 gap-x-14">
                    <div>
                      <h4 className="text-[12px] font-semibold tracking-[0.18em] text-[#F5A300]">
                        EXPLORE MORE
                      </h4>
                      <ul className="mt-5 space-y-3 text-[12px] text-white/90">
                        <li>
                          <a href="#" className="hover:text-white">
                            Homepage
                          </a>
                        </li>
                        <li>
                          <a href="#" className="hover:text-white">
                            Company Info
                          </a>
                        </li>
                        <li>
                          <a href="#" className="hover:text-white">
                            Reach Out
                          </a>
                        </li>
                        <li>
                          <a href="#" className="hover:text-white">
                            Toxic Exposure
                          </a>
                        </li>
                        <li>
                          <a href="#" className="hover:text-white">
                            Group Litigation
                          </a>
                        </li>
                        <li>
                          <a href="#" className="hover:text-white">
                            Wound and Accident
                          </a>
                        </li>
                      </ul>
                    </div>

                    <div>
                      <h4 className="text-[12px] font-semibold tracking-[0.18em] text-[#F5A300]">
                        EXPOSURE
                      </h4>
                      <ul className="mt-5 space-y-3 text-[12px] text-white/90">
                        <li>
                          <a href="#" className="hover:text-white">
                            Semaglutide Info
                          </a>
                        </li>
                        <li>
                          <a href="#" className="hover:text-white">
                            Asbestos Cancer
                          </a>
                        </li>
                        <li>
                          <a href="#" className="hover:text-white">
                            Glyphosate Cases
                          </a>
                        </li>
                        <li>
                          <a href="#" className="hover:text-white">
                            Baby Powder Claim
                          </a>
                        </li>
                        <li>
                          <a href="#" className="hover:text-white">
                            Birth Control Harm
                          </a>
                        </li>
                      </ul>
                    </div>

                    <div>
                      <h4 className="text-[12px] font-semibold tracking-[0.18em] text-[#F5A300]">
                        LITIGATION
                      </h4>
                      <ul className="mt-5 space-y-3 text-[12px] text-white/90">
                        <li>
                          <a href="#" className="hover:text-white">
                            Taxi Assault Cases
                          </a>
                        </li>
                        <li>
                          <a href="#" className="hover:text-white">
                            Pelvic Mesh Complications
                          </a>
                        </li>
                        <li>
                          <a href="#" className="hover:text-white">
                            Digital Overuse Harm
                          </a>
                        </li>
                        <li>
                          <a href="#" className="hover:text-white">
                            Gaming Disorder Help
                          </a>
                        </li>
                      </ul>
                    </div>

                    <div>
                      <h4 className="text-[12px] font-semibold tracking-[0.18em] text-[#F5A300]">
                        WOUND AND ACCIDENT
                      </h4>
                      <ul className="mt-5 space-y-3 text-[12px] text-white/90">
                        <li>
                          <a href="#" className="hover:text-white">
                            Abuse and Assault
                          </a>
                        </li>
                        <li>
                          <a href="#" className="hover:text-white">
                            Vehicle Collisions
                          </a>
                        </li>
                        <li>
                          <a href="#" className="hover:text-white">
                            Premises Liability
                          </a>
                        </li>
                        <li>
                          <a href="#" className="hover:text-white">
                            Trucking Accidents
                          </a>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-10 h-[1px] w-full bg-white/20" />

              <div className="mt-5 flex w-full items-center justify-between text-[11px] text-white/60">
                <div>© 2025 Brandname. All Rights Reserved.</div>

                <div className="flex items-center gap-8">
                  <a href="#" className="hover:text-white/80">
                    Sitemap
                  </a>
                  <a href="#" className="hover:text-white/80">
                    Privacy Policy
                  </a>
                  <a href="#" className="hover:text-white/80">
                    Disclaimer
                  </a>
                </div>
              </div>
            </div>
          </footer>
        </div>
      </div>
    </section>
  );
}
