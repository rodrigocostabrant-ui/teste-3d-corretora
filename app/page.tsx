import { Hero } from "@/components/hero/Hero";
import { Highlights } from "@/components/sections/Highlights";
import { Gallery } from "@/components/sections/Gallery";
import { Architecture } from "@/components/sections/Architecture";
import { Location } from "@/components/sections/Location";
import { CTA } from "@/components/sections/CTA";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    <div className="flex flex-1 flex-col">
      <Hero />
      <Highlights />
      <Gallery />
      <Architecture />
      <Location />
      <CTA />
      <Footer />
    </div>
  );
}
