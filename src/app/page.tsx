import Hero from "@/components/home/Hero";
import Directions from "@/components/home/Directions";
import Trust from "@/components/home/Trust";
import FeaturedProperties from "@/components/home/FeaturedProperties";
import CtaSection from "@/components/home/CtaSection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Directions />
      <Trust />
      <FeaturedProperties />
      <CtaSection />
    </>
  );
}
