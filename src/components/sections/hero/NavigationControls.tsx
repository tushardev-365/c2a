export default function NavigationControls() {
  return (
    <div className="flex items-center gap-4">
      <button
        type="button"
        className="grid h-[56px] w-[56px] place-items-center rounded-[16px] bg-[#FFB800] shadow-[0_14px_28px_rgba(0,0,0,0.10)]"
        aria-label="Previous"
      >
        <span className="text-[20px] font-black text-[#0B4A87]">←</span>
      </button>

      <div className="flex items-center gap-2">
        <span className="h-[6px] w-[34px] rounded-[999px] bg-[#0B4A87]" />
        <span className="h-[6px] w-[6px] rounded-full bg-[#C8D7EA]" />
        <span className="h-[6px] w-[6px] rounded-full bg-[#C8D7EA]" />
      </div>

      <button
        type="button"
        className="grid h-[56px] w-[56px] place-items-center rounded-[16px] bg-[#FFB800] shadow-[0_14px_28px_rgba(0,0,0,0.10)]"
        aria-label="Next"
      >
        <span className="text-[20px] font-black text-[#0B4A87]">→</span>
      </button>
    </div>
  );
}
