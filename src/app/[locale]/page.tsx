import { setRequestLocale } from "next-intl/server";
import { Hero } from "@/components/sections/hero";
import { MissionVision } from "@/components/sections/mission-vision";
import { StatsBanner } from "@/components/sections/stats-banner";
import { FeaturedActivities } from "@/components/sections/featured-activities";
import { Testimonials } from "@/components/sections/testimonials";
import { CtaBanner } from "@/components/sections/cta-banner";

type PageProps = {
  params: Promise<{ locale: string }>;
};

export default async function HomePage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <Hero />
      <MissionVision />
      <StatsBanner />
      <FeaturedActivities />
      <Testimonials />
      <CtaBanner />
    </>
  );
}
