import AppTeaser from "./components/AppTeaser";
import ArtistInvestorStrip from "./components/ArstisInvestorStrip";
import BeatSection from "./components/BeatSection";
import BulletImageSection from "./components/BulletImageSection";
import CardGridSection from "./components/CardGridSection";
import CenterCTA from "./components/CenterCTA";
import FAQ from "./components/FAQ";
import FeatureStrip from "./components/FeatureStrip";
import Footer from "./components/Footer";
import HeroSection from "./components/HeroSection";
import HeroStrip from "./components/HeroStrip";
import LogoStrip from "./components/LogoStrip";
import NoLimitsStrip from "./components/NolimitStrips";
import PinCardSection from "./components/PinCardSection";
import ProcessStrip from "./components/ProcessStrip";
import QuoteForm from "./components/QuoteForm";
import SplitFeature from "./components/SplitFeature";
import TestimonialSection from "./components/TestimonialSection";

export default function Home() {
  return (
    <>
      <HeroSection />
      <FeatureStrip />
      <BulletImageSection />
      <BeatSection />
      <LogoStrip />
      <CardGridSection />
      <HeroStrip />
      <QuoteForm />
      <AppTeaser />
      <NoLimitsStrip />
      <SplitFeature />
      <TestimonialSection />
      <ProcessStrip />
      <PinCardSection />
      <ArtistInvestorStrip />
      <FAQ />
      <CenterCTA />
      <Footer />
    </>
  );
}
