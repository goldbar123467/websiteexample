import { Navigation, LanguageSelector } from "@/components/shared";
import {
  Hero,
  About,
  Services,
  ROICalculator,
  SidingConfigurator,
  Portfolio,
  Testimonials,
  WhyChooseUs,
  ServiceArea,
  Contact,
  Footer,
} from "@/components/sections";
import { DataFlowBackground } from "@/components/effects";

export default function Home() {
  return (
    <>
      <DataFlowBackground />
      <LanguageSelector />
      <Navigation />
      <main className="bg-primary-bg relative z-10">
        <Hero />
        <About />
        <Services />
        <ROICalculator />
        <SidingConfigurator />
        <Portfolio />
        <Testimonials />
        <WhyChooseUs />
        <ServiceArea />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
