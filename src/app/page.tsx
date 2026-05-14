import { Hero } from "@/components/sections/Hero";
import { ClientLogos } from "@/components/sections/ClientLogos";
import { Services } from "@/components/sections/Services";
import { WhyAFlow } from "@/components/sections/WhyAFlow";
import { Process } from "@/components/sections/Process";
import { CaseStudies } from "@/components/sections/CaseStudies";
import { LogoStrip } from "@/components/sections/LogoStrip";
import { Testimonials } from "@/components/sections/Testimonials";
import { TechStack } from "@/components/sections/TechStack";
import { Engagement } from "@/components/sections/Engagement";
import { Pricing } from "@/components/sections/Pricing";
import { FAQ } from "@/components/sections/FAQ";
import { FinalCTA } from "@/components/sections/FinalCTA";

export default function Home() {
  return (
    <>
      <Hero />
      <ClientLogos />
      <Services />
      <WhyAFlow />
      <Process />
      <CaseStudies />
      <LogoStrip />
      <Testimonials />
      <TechStack />
      <Engagement />
      <Pricing />
      <FAQ />
      <FinalCTA />
    </>
  );
}
