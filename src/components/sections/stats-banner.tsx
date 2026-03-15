"use client";

import { useTranslations } from "next-intl";
import { Container } from "@/components/layout/container";
import { STATS } from "@/constants";
import { StaggerChildren, StaggerItem } from "@/components/ui/stagger-children";

export function StatsBanner() {
  const t = useTranslations();

  return (
    <section className="bg-primary-500 py-16">
      <Container>
        <StaggerChildren className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {STATS.map((stat) => (
            <StaggerItem key={stat.labelKey} className="text-center">
              <p className="text-4xl font-bold text-white">{stat.value}</p>
              <p className="mt-2 text-primary-100">{t(stat.labelKey)}</p>
            </StaggerItem>
          ))}
        </StaggerChildren>
      </Container>
    </section>
  );
}
