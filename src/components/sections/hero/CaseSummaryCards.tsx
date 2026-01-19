import { CASE_SUMMARY_CARDS } from "@/lib/hero-constants";

export default function CaseSummaryCards() {
  return (
    <div className="mt-5">
      <p className="text-[13px] font-semibold text-[#0B4A87]">Case Summary</p>

      <div className="mt-3 grid grid-cols-3 gap-3">
        {CASE_SUMMARY_CARDS.map((card) => (
          <div
            key={card.value}
            className="rounded-3xl bg-white px-4 py-3 shadow-[0_10px_20px_rgba(0,0,0,0.10)]"
          >
            <p className="whitespace-pre-line text-[10px] text-black/45">
              {card.label}
            </p>
            <p className="mt-2 text-[12px] font-semibold text-[#0B4A87]">
              {card.value}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
