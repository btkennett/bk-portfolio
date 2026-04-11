import Hero from "@/components/Hero";
import Story from "@/components/Story";
import CostRevolution from "@/components/CostRevolution";
import TheLeap from "@/components/TheLeap";
import SystemConstellation from "@/components/SystemConstellation";
import FeatureSpotlights from "@/components/FeatureSpotlights";
import ByTheNumbers from "@/components/ByTheNumbers";
import AIAdvantage from "@/components/AIAdvantage";
import AskBrian from "@/components/AskBrian";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="overflow-x-hidden">
      <Hero />
      <Story />
      <CostRevolution />
      <TheLeap />
      
      {/* The new star of the show */}
      <section className="py-20 md:py-32 bg-bg-elevated border-y border-border">
        <div className="max-w-5xl mx-auto px-6">
          <div className="flex items-center gap-4 mb-8">
            <div className="h-px flex-1 bg-gradient-to-r from-transparent to-border" />
            <span className="text-accent text-xs tracking-[0.3em] uppercase font-[family-name:var(--font-mono)]">
              ASK BRIAN
            </span>
            <div className="h-px flex-1 bg-gradient-to-l from-transparent to-border" />
          </div>
          <h2 className="text-4xl md:text-6xl font-[family-name:var(--font-display)] font-bold text-center mb-4">
            Talk to the builder.
          </h2>
          <p className="text-text-secondary text-center text-xl max-w-2xl mx-auto mb-16">
            No pitch deck. No filtered version. Just the guy who built it all.
          </p>
          
          <AskBrian />
        </div>
      </section>

      <SystemConstellation />
      <FeatureSpotlights />
      <ByTheNumbers />
      <AIAdvantage />
      <Footer />
    </main>
  );
}
