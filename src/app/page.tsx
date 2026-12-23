import { About } from "@/components/About";
import { Communities } from "@/components/Communities";
import { Contact } from "@/components/Contact";
import { Differentiators } from "@/components/Differentiators";
import { Faq } from "@/components/Faq";
import { FeaturedProperties } from "@/components/FeaturedProperties";
import { Hero } from "@/components/Hero";
import { Pathways } from "@/components/Pathways";
import { Process } from "@/components/Process";
import { Services } from "@/components/Services";
import { Tools } from "@/components/Tools";
import { Trust } from "@/components/Trust";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Pathways />
      <Services />
      <FeaturedProperties />
      <Communities />
      <About />
      <Process />
      <Differentiators />
      <Tools addressLookup={Boolean(process.env.RENTCAST_API_KEY)} />
      <Trust />
      <Faq />
      <Contact />
    </>
  );
}
