"use client";

import { useTranslations } from "next-intl";
import { Quote } from "lucide-react";
import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Card } from "@/components/ui/card";
import { TESTIMONIALS } from "@/constants";
import { AnimateIn } from "@/components/ui/animate-in";
import { StaggerChildren, StaggerItem } from "@/components/ui/stagger-children";

export function Testimonials() {
  const t = useTranslations();

  return (
    <section className="bg-white py-20">
      <Container>
        <AnimateIn>
          <SectionHeading
            title={t("testimonials.heading")}
            subtitle={t("testimonials.subtitle")}
            className="mb-12"
          />
        </AnimateIn>
        <StaggerChildren className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {TESTIMONIALS.map((testimonial) => (
            <StaggerItem key={testimonial.nameKey}>
              <Card className="p-8" hover={false}>
                <Quote className="mb-4 h-12 w-12 text-primary-100" />
                <p className="mb-6 italic text-warm-600">
                  &ldquo;{t(testimonial.quoteKey)}&rdquo;
                </p>
                <p className="font-semibold text-warm-900">
                  {t(testimonial.nameKey)}
                </p>
                <p className="text-sm text-warm-500">
                  {t(testimonial.roleKey)}
                </p>
              </Card>
            </StaggerItem>
          ))}
        </StaggerChildren>
      </Container>
    </section>
  );
}
