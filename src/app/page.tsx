import { Faq } from "@/components/faq";
import { HowItWorks } from "@/components/how-it-works";
import { Hero, RealFeeds, StepsBand } from "@/components/hero-and-feeds";
import { Features, Footer, GetStarted, WhoItsFor } from "@/components/page-sections";
import { Pricing } from "@/components/pricing";
import { SiteChrome } from "@/components/site-chrome";
import { Testimonials } from "@/components/testimonials";

export default function HomePage() {
  return (
    <div id="top">
      <SiteChrome />
      <main>
        <Hero />
        <StepsBand />
        <RealFeeds />
        <HowItWorks />
        <Features />
        <WhoItsFor />
        <Testimonials />
        <Pricing />
        <Faq />
        <GetStarted />
      </main>
      <Footer />
    </div>
  );
}
