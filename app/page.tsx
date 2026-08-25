import Image from "next/image";
import Hero from "./components/home/Hero";
import Works from "./components/home/Works";
import WhyTrustLineLens from "./components/home/Trust";
import FinalCTA from "./components/home/Final";
import HelpCommunitySection from "./components/home/Help";
import LiveNowSection from "./components/home/Live";
import ExploreAroundYouSection from "./components/home/Explore";
import Stats from "./components/home/Stats";

export default function Home() {
  return (
    <div className="bg-[#0a0e27] text-white relative overflow-hidden">
      <div className="pointer-events-none absolute -top-24 right-[-80px] h-[420px] w-[420px] rounded-full bg-blue-500/20 blur-[110px]" />
      <div className="pointer-events-none absolute -bottom-32 -left-24 h-[460px] w-[460px] rounded-full bg-indigo-600/25 blur-[120px]" />

      {/* curved route lines in the background */}
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full opacity-50"
        viewBox="0 0 1240 760"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M -50 620 C 250 560, 400 700, 700 520 S 1100 420, 1300 480"
          stroke="url(#g1)"
          strokeWidth="1.4"
          fill="none"
        />
        <path
          d="M -50 180 C 200 260, 350 60, 640 160 S 1000 260, 1300 120"
          stroke="url(#g2)"
          strokeWidth="1.4"
          fill="none"
        />
        <defs>
          <linearGradient id="g1" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#3b82f6" stopOpacity="0" />
            <stop offset="50%" stopColor="#3b82f6" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#4f46e5" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="g2" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#4f46e5" stopOpacity="0" />
            <stop offset="50%" stopColor="#38bdf8" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>
      <Hero />
      <LiveNowSection />
      <ExploreAroundYouSection />
      <Works />
      <Stats/>
      <HelpCommunitySection />
      <WhyTrustLineLens />
      <FinalCTA />
      
    </div>
  );
}
