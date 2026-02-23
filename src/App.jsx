import { Navigation } from "./components/Navigation";
import { HeroSection } from "./components/HeroSection";
import { SocialProof } from "./components/SocialProof";
import { BentoGrid } from "./components/BentoGrid";
import { AIProcessVisualization } from "./components/AIProcessVisualization";
import { CodeSnippet } from "./components/CodeSnippet";
import { Testimonials } from "./components/Testimonials";
import { Pricing } from "./components/Pricing";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-[#080808] text-white antialiased overflow-x-hidden">
      <Navigation />
      <HeroSection />
      <SocialProof />
      <BentoGrid />
      <AIProcessVisualization />
      <CodeSnippet />
      <Testimonials />
      <Pricing />
      <Footer />
    </div>
  );
}
