import Container from "@/components/layout/Container";
import EnquiryTab from "@/components/sections/hero/EnquiryTab";
import HeroDesktop from "@/components/sections/hero/HeroDesktop";
import HeroMobileTop from "@/components/sections/hero/HeroMobileTop";
import HeroMobileBottom from "@/components/sections/hero/HeroMobileBottom";
import { MOBILE_SCROLL_BUFFER } from "@/lib/hero-constants";

export default function Hero() {
  return (
    <section className="w-full bg-white">
      <EnquiryTab />

      <Container>
        {/* Desktop Layout */}
        <HeroDesktop />

        {/* Mobile Layout */}
        <div className="block lg:hidden">
          <div
            className="mx-auto w-full max-w-[390px] overflow-visible px-0 pt-6"
            style={{ paddingBottom: MOBILE_SCROLL_BUFFER }}
          >
            <div className="relative">
              <HeroMobileTop />
              <HeroMobileBottom />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
