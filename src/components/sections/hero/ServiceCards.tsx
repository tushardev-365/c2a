import Image from "next/image";
import { SERVICE_CARDS } from "@/lib/hero-constants";

export default function ServiceCards() {
  return (
    <div className="absolute bottom-[1%] left-[18%] right-[28%] -translate-x-[50%]">
      <div className="grid grid-cols-3 gap-5">
        {SERVICE_CARDS.map((card) => (
          <div
            key={card.title}
            className="group rounded-[12px] border border-white/20 bg-white/25 p-4 opacity-67 shadow-[0_14px_30px_rgba(0,0,0,0.10)] backdrop-blur-2xl transition-all duration-200 hover:-translate-y-[4px] hover:bg-white/18 hover:shadow-[0_22px_48px_rgba(0,0,0,0.14)]"
          >
            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-white/55 shadow-sm backdrop-blur transition-transform duration-200 group-hover:scale-[1.03]">
              <Image
                src={card.iconSrc}
                alt=""
                width={22}
                height={22}
                className="h-[22px] w-[22px] select-none"
              />
            </div>

            <p className="whitespace-pre-line text-[13px] font-medium leading-snug text-[#0B4A87]">
              {card.title}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
