import Hero from "@/components/Hero";
import Story from "@/components/Story";
import CostRevolution from "@/components/CostRevolution";
import TheLeap from "@/components/TheLeap";
import SystemConstellation from "@/components/SystemConstellation";
import FeatureSpotlights from "@/components/FeatureSpotlights";
import ByTheNumbers from "@/components/ByTheNumbers";
import AIAdvantage from "@/components/AIAdvantage";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="overflow-x-hidden">
      <Hero />
      <Story />
      <CostRevolution />
      <TheLeap />
      <SystemConstellation />
      <FeatureSpotlights />
      <ByTheNumbers />
      <AIAdvantage />
      <Footer />
    </main>
  );
}
