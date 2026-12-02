import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Projects from "@/components/Projects";
import ImpactStrip from "@/components/ImpactStrip";
import Modes from "@/components/Modes";
import Story from "@/components/Story";
import TrophyCase from "@/components/TrophyCase";
import Footer from "@/components/Footer";

const tickerItems = [
  "AI Engineer",
  "Founder",
  "Builder",
  "Hackathon Winner",
  "TMCF Challenge Winner",
  "LLM Engineer",
  "Basketball Head",
  "Product Thinker",
  "CS Student",
  "Full-Stack Dev",
  "Community Builder",
  "AI Consultant",
  "Problem Solver",
];

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main-content">
        <Hero />
        <Marquee items={tickerItems} />
        <ImpactStrip />
        <Projects limit={3} showViewAll />
        <Modes />
        <Story />
        <TrophyCase />
      </main>
      <Footer />
    </>
  );
}
