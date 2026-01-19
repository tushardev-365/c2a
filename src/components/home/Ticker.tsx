import Container from "@/components/layout/Container";

const LEFT_REPEAT = "Fast, Private Claim Assessments.";
const RIGHT_TEXT =
  "Connect2Attorney Links People With Premier Lawyers, Offering Committed Advocacy And Tailored Legal Support.";

export default function Ticker() {
  return (
    <div className="w-full bg-[#003C7E]">
      <Container>
        <div className="relative flex h-11 items-center overflow-hidden border-y border-black/20">
          <div className="ticker-track flex items-center whitespace-nowrap">
            {/* repeated yellow segments */}
            <div className="flex items-center gap-5 pr-8">
              <span className="h-4 w-4 rounded-full bg-[#FFB800]" />
              <span className="text-sm font-semibold text-[#FFB800]">
                {LEFT_REPEAT}
              </span>
            </div>

            <div className="flex items-center gap-5 pr-8">
              <span className="h-4 w-4 rounded-full bg-[#FFB800]" />
              <span className="text-sm font-semibold text-[#FFB800]">
                {LEFT_REPEAT}
              </span>
            </div>

            {/* long white text */}
            <div className="flex items-center gap-5 pr-10">
              <span className="h-4 w-4 rounded-full bg-[#FFB800]" />
              <span className="text-sm font-semibold text-white">
                {RIGHT_TEXT}
              </span>
            </div>
          </div>

          {/* duplicate for seamless loop */}
          <div className="ticker-track flex items-center whitespace-nowrap">
            <div className="flex items-center gap-5 pr-8">
              <span className="h-4 w-4 rounded-full bg-[#FFB800]" />
              <span className="text-sm font-semibold text-[#FFB800]">
                {LEFT_REPEAT}
              </span>
            </div>

            <div className="flex items-center gap-5 pr-8">
              <span className="h-4 w-4 rounded-full bg-[#FFB800]" />
              <span className="text-sm font-semibold text-[#FFB800]">
                {LEFT_REPEAT}
              </span>
            </div>

            <div className="flex items-center gap-5 pr-10">
              <span className="h-4 w-4 rounded-full bg-[#FFB800]" />
              <span className="text-sm font-semibold text-white">
                {RIGHT_TEXT}
              </span>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
