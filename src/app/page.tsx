import { Faq } from "@/components/faq";
import { HowItWorks } from "@/components/how-it-works";
import { Hero, RealFeeds, StepsBand } from "@/components/hero-and-feeds";
import { Features, Footer, GetStarted, Pricing, WhoItsFor } from "@/components/page-sections";
import { Header, MetaBar } from "@/components/site-chrome";
import { Testimonials } from "@/components/testimonials";

export default function HomePage() {
  return (
    <div id="top">
      <MetaBar />
      <Header />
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
