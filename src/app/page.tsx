import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Differentiators } from "@/components/Differentiators";
import { FeaturedProperties } from "@/components/FeaturedProperties";
import { Hero } from "@/components/Hero";
import { Services } from "@/components/Services";
import { Trust } from "@/components/Trust";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Services />
      <FeaturedProperties />
      <About />
      <Differentiators />
      <Trust />
      <Contact />
    </>
  );
}
