import { LAWSUIT_OPTIONS } from "@/lib/hero-constants";

interface SettlementGraphProps {
  variant?: "desktop" | "mobile";
  selected?: (typeof LAWSUIT_OPTIONS)[number];
}

const GRAPH_DATA: Record<
  (typeof LAWSUIT_OPTIONS)[number],
  {
    successNumber: string;
    progressDesktop: string;
    progressMobile: string;
    yLabels: [string, string, string, string];
    months: [string, string, string];
    barDesktop: [number, number, number];
    barMobile: [number, number, number];
    barColors: ["#DFE5EB", "#7C84A3", "#0B4A87"];
  }
> = {
  //  Steady rise
  "Talcum Powder Lawsuit": {
    successNumber: "2,45,200",
    progressDesktop: "w-[24%]",
    progressMobile: "w-[28%]",
    yLabels: ["90K", "60K", "30K", "10K"],
    months: ["Apr", "Jul", "Sept"],
    barDesktop: [44, 72, 96],
    barMobile: [38, 62, 82],
    barColors: ["#DFE5EB", "#7C84A3", "#0B4A87"],
  },

  //  Big spike at the end
  "Roundup Lawsuit": {
    successNumber: "3,12,850",
    progressDesktop: "w-[32%]",
    progressMobile: "w-[36%]",
    yLabels: ["120K", "80K", "40K", "20K"],
    months: ["Mar", "Jun", "Sept"],
    barDesktop: [28, 58, 108],
    barMobile: [26, 50, 92],
    barColors: ["#DFE5EB", "#7C84A3", "#0B4A87"],
  },

  //  High → dip → high (zigzag)
  "Mesothelioma Lawsuit": {
    successNumber: "1,78,640",
    progressDesktop: "w-[18%]",
    progressMobile: "w-[22%]",
    yLabels: ["200K", "140K", "80K", "40K"],
    months: ["Feb", "May", "Aug"],
    barDesktop: [96, 42, 104],
    barMobile: [82, 36, 88],
    barColors: ["#DFE5EB", "#7C84A3", "#0B4A87"],
  },

  //  Growth but not extreme (peak mid)
  "Depo-Provera Lawsuit": {
    successNumber: "2,06,410",
    progressDesktop: "w-[26%]",
    progressMobile: "w-[30%]",
    yLabels: ["100K", "70K", "40K", "15K"],
    months: ["Jan", "Apr", "Jul"],
    barDesktop: [36, 88, 68],
    barMobile: [32, 76, 58],
    barColors: ["#DFE5EB", "#7C84A3", "#0B4A87"],
  },
};

export default function SettlementGraph({
  variant = "desktop",
  selected,
}: SettlementGraphProps) {
  const isMobile = variant === "mobile";

  const safeSelected =
    selected ?? ("Talcum Powder Lawsuit" as (typeof LAWSUIT_OPTIONS)[number]);

  const data = GRAPH_DATA[safeSelected];

  const barH = isMobile ? data.barMobile : data.barDesktop;

  return (
    <div
      className={[
        "rounded-[18px] bg-white shadow-[0_16px_34px_rgba(25,40,70,0.12)]",
        isMobile ? "rounded-[22px] px-5 py-5" : "px-5 py-4",
      ].join(" ")}
    >
      {/* Header */}
      <div className="flex items-start justify-between">
        <p
          className={[
            "pt-[2px] font-semibold text-[#0B4A87]",
            isMobile ? "text-[14px]" : "text-[13px]",
          ].join(" ")}
        >
          Settlement Success:
        </p>
        <p
          className={[
            "font-bold text-[#0B4A87]",
            isMobile ? "text-[28px]" : "text-[22px]",
          ].join(" ")}
        >
          {data.successNumber}
        </p>
      </div>

      {/* Progress Bar */}
      <div className={isMobile ? "mt-4" : "mt-3"}>
        <div className="h-[2px] w-full rounded-full bg-[#E2ECF7]">
          <div
            className={[
              "h-[2px] rounded-full bg-[#FFB800]",
              "transition-all duration-500 ease-out", //  smooth progress anim too
              isMobile ? data.progressMobile : data.progressDesktop,
            ].join(" ")}
          />
        </div>
      </div>

      {/* Chart */}
      <div className="mt-4 grid grid-cols-[52px_1fr] gap-3">
        {/* Y-axis labels */}
        <div
          className={[
            "flex flex-col justify-between pb-7 font-semibold text-[#5D86B0]",
            isMobile ? "text-[10px]" : "text-[9px]",
          ].join(" ")}
        >
          <span>{data.yLabels[0]}</span>
          <span>{data.yLabels[1]}</span>
          <span>{data.yLabels[2]}</span>
          <span>{data.yLabels[3]}</span>
        </div>

        {/* Chart area */}
        <div className="relative">
          {/* Grid lines */}
          <div className="absolute inset-x-0 top-0 flex flex-col gap-[22px]">
            <div className="h-px w-full bg-[#E8F0FA]" />
            <div className="h-px w-full bg-[#E8F0FA]" />
            <div className="h-px w-full bg-[#E8F0FA]" />
            <div className="h-px w-full bg-[#E8F0FA]" />
          </div>

          {/* Bars */}
          <div
            className={[
              "relative z-10 flex items-end justify-between pt-2",
              isMobile ? "px-7" : "px-6",
            ].join(" ")}
          >
            {/* Bar 1 */}
            <div className="flex flex-col items-center gap-2">
              <div
                className={[
                  "rounded-[16px]",
                  "transition-[height] duration-500 ease-out", //  bar height anim
                  isMobile ? "w-[42px]" : "w-[40px]",
                ].join(" ")}
                style={{
                  height: `${barH[0]}px`,
                  background: data.barColors[0],
                }}
              />
              <span
                className={[
                  "font-semibold text-[#0B4A87]",
                  isMobile ? "text-[10px]" : "text-[9px]",
                ].join(" ")}
              >
                {data.months[0]}
              </span>
            </div>

            {/* Bar 2 */}
            <div className="flex flex-col items-center gap-2">
              <div
                className={[
                  "rounded-[16px]",
                  "transition-[height] duration-500 ease-out",
                  isMobile ? "w-[42px]" : "w-[40px]",
                ].join(" ")}
                style={{
                  height: `${barH[1]}px`,
                  background: data.barColors[1],
                }}
              />
              <span
                className={[
                  "font-semibold text-[#0B4A87]",
                  isMobile ? "text-[10px]" : "text-[9px]",
                ].join(" ")}
              >
                {data.months[1]}
              </span>
            </div>

            {/* Bar 3 */}
            <div className="flex flex-col items-center gap-2">
              <div
                className={[
                  "rounded-[16px]",
                  "transition-[height] duration-500 ease-out",
                  isMobile ? "w-[42px]" : "w-[40px]",
                ].join(" ")}
                style={{
                  height: `${barH[2]}px`,
                  background: data.barColors[2],
                }}
              />
              <span
                className={[
                  "font-semibold text-[#0B4A87]",
                  isMobile ? "text-[10px]" : "text-[9px]",
                ].join(" ")}
              >
                {data.months[2]}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
