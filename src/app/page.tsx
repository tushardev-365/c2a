import Header from "@/components/home/Header";
import Ticker from "@/components/home/Ticker";
import Hero from "@/components/home/Hero";
import LegalSolutions from "@/components/home/LegalSolutions";
import OurProcess from "@/components/home/OurProcess";
import OurMission from "@/components/home/OurMission";
import Resources from "@/components/home/Resources";
import Byj from "@/components/home/Byj";
import Questions from "@/components/home/Questions";
import Bottom from "@/components/home/Bottom";

export default function Home() {
  return (
    <main className="min-h-screen text-black">
      <Header />
      <Ticker />
      <Hero />
      <LegalSolutions />
      <OurProcess />
      <OurMission />
      <Resources />
      <Byj />
      <Questions />
      <Bottom />
    </main>
  );
}
