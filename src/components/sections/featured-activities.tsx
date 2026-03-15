"use client";

import { useTranslations } from "next-intl";
import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Card } from "@/components/ui/card";
import { ImageWithFallback } from "@/components/ui/image-with-fallback";
import { ACTIVITIES } from "@/constants";
import { AnimateIn } from "@/components/ui/animate-in";
import { StaggerChildren, StaggerItem } from "@/components/ui/stagger-children";

export function FeaturedActivities() {
  const t = useTranslations();

  return (
    <section className="bg-warm-50 py-20">
      <Container>
        <AnimateIn>
          <SectionHeading
            title={t("activities.heading")}
            subtitle={t("activities.subtitle")}
            className="mb-12"
          />
        </AnimateIn>
        <StaggerChildren className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {ACTIVITIES.map((activity) => (
            <StaggerItem key={activity.titleKey}>
              <Card>
                <ImageWithFallback
                  src={activity.image}
                  alt={t(activity.titleKey)}
                  width={400}
                  height={192}
                  className="h-48 w-full object-cover"
                />
                <div className="p-6">
                  <h3 className="font-serif text-xl font-bold text-warm-900">
                    {t(activity.titleKey)}
                  </h3>
                  <p className="mt-2 text-warm-500">{t(activity.descKey)}</p>
                </div>
              </Card>
            </StaggerItem>
          ))}
        </StaggerChildren>
      </Container>
    </section>
  );
}
