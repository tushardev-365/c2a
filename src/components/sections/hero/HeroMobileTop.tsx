import Button from "@/components/ui/Button";
import MaskedShape from "@/components/ui/MaskedShape";
import {
  MOBILE_SHAPE_W,
  MOBILE_BLUE_SHIFT_Y,
  MOBILE_BLUE_HEIGHT,
  MOBILE_BLUE_CONTENT_PT,
  MOBILE_BLUE_CONTENT_PX,
  MOBILE_H1_SIZE,
  MOBILE_H1_LEADING,
  MOBILE_P_SIZE,
  MOBILE_P_MAXW,
  MOBILE_BUTTON_H,
  ASSETS,
} from "@/lib/hero-constants";

export default function HeroMobileTop() {
  return (
    <div
      className="relative mx-auto"
      style={{
        width: MOBILE_SHAPE_W,
        marginTop: `${MOBILE_BLUE_SHIFT_Y}px`,
      }}
    >
      <MaskedShape
        maskSrc={ASSETS.hero.mobileTopMask}
        maskSize="95% 95%"
        maskSizeWebkit="96% 96%"
        height={MOBILE_BLUE_HEIGHT}
        className="relative w-full"
      >
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0B4A87] via-[#0A5FB5] to-[#074C92]" />

        {/* Video overlay */}
        <div className="absolute inset-0 opacity-[0.10] mix-blend-screen">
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
        <div
          className="relative z-10 flex flex-col text-white"
          style={{
            paddingTop: MOBILE_BLUE_CONTENT_PT,
            paddingLeft: MOBILE_BLUE_CONTENT_PX,
            paddingRight: 26,
          }}
        >
          <h1
            className="font-serif text-[#FFB800]"
            style={{
              fontSize: MOBILE_H1_SIZE,
              lineHeight: MOBILE_H1_LEADING,
            }}
          >
            Empowering
            <br />
            Justice, Starting
            <br />
            Now
          </h1>

          <p
            className="mt-4 text-white/85"
            style={{
              fontSize: MOBILE_P_SIZE,
              maxWidth: MOBILE_P_MAXW,
              lineHeight: 1.45,
            }}
          >
            Free, confidential case reviews. Serving all 50 states. No fees
            unless you win.
          </p>

          <div className="mt-5">
            <Button
              variant="heroCta"
              className="gap-3 rounded-[999px] px-5 text-[14px] font-semibold"
              style={{ height: MOBILE_BUTTON_H }}
            >
              Check if you Qualify
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#0B4A87] text-white">
                ↗
              </span>
            </Button>
          </div>
        </div>
      </MaskedShape>
    </div>
  );
}
