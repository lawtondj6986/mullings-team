import { About } from "@/components/About";
import { Analyzer } from "@/components/Analyzer";
import { AreaBand } from "@/components/AreaBand";
import { Contact } from "@/components/Contact";
import { Differentiators } from "@/components/Differentiators";
import { Faq } from "@/components/Faq";
import { FeaturedProperties } from "@/components/FeaturedProperties";
import { Hero } from "@/components/Hero";
import { Pathways } from "@/components/Pathways";
import { Process } from "@/components/Process";
import { Services } from "@/components/Services";
import { Trust } from "@/components/Trust";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Pathways />
      <Services />
      <FeaturedProperties />
      <AreaBand />
      <About />
      <Process />
      <Differentiators />
      <Analyzer />
      <Trust />
      <Faq />
      <Contact />
    </>
  );
}
