import Hero from "@/components/Hero";
import Story from "@/components/Story";
import CostRevolution from "@/components/CostRevolution";
import TheLeap from "@/components/TheLeap";
import FeatureSpotlights from "@/components/FeatureSpotlights";
import SystemConstellation from "@/components/SystemConstellation";
import AIAdvantage from "@/components/AIAdvantage";
import OnTheRecord from "@/components/OnTheRecord";
import AskBrian from "@/components/AskBrian";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="overflow-x-hidden">
      <Hero />
      <Story />
      <CostRevolution />
      <TheLeap />
      <FeatureSpotlights />
      <SystemConstellation />
      <AIAdvantage />
      <OnTheRecord />

      <section className="py-24 md:py-32">
        <div className="max-w-5xl mx-auto px-6 md:px-12 lg:px-16">
          <div className="flex items-baseline gap-4 mb-12">
            <span className="font-[family-name:var(--font-mono)] text-[10px] md:text-[11px] tracking-[0.28em] uppercase text-accent">
              Case № VII
            </span>
            <span className="font-[family-name:var(--font-mono)] text-[10px] md:text-[11px] tracking-[0.28em] uppercase text-text-secondary">
              In conversation
            </span>
          </div>
          <AskBrian />
        </div>
      </section>

      <Footer />
    </main>
  );
}
