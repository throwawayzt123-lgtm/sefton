import AboutSection from "@/components/AboutSection";
import CtaSection from "@/components/CtaSection";
import HeroScrollVideo from "@/components/HeroScrollVideo";
import ServicesSection from "@/components/ServicesSection";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import TestimonialsSection from "@/components/TestimonialsSection";

export default function Home() {
  return (
    <>
      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-60 focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-sm focus:text-bone"
      >
        Skip to content
      </a>

      <SiteHeader />

      <main className="flex-1">
        <HeroScrollVideo />
        <AboutSection />
        <ServicesSection />
        <TestimonialsSection />
        <CtaSection />
      </main>

      <SiteFooter />
    </>
  );
}
