"use client";

import { useTranslations } from "next-intl";
import { Target, Eye } from "lucide-react";
import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Card } from "@/components/ui/card";
import { AnimateIn } from "@/components/ui/animate-in";

export function MissionVision() {
  const t = useTranslations("mission");

  return (
    <section className="bg-white py-20">
      <Container>
        <AnimateIn>
          <SectionHeading
            title={t("heading")}
            subtitle={t("subtitle")}
            className="mb-16"
          />
        </AnimateIn>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          <AnimateIn direction="left" delay={0.1}>
            <Card className="p-8" hover={false}>
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-primary-100">
                <Target className="h-7 w-7 text-primary-600" />
              </div>
              <h3 className="font-serif text-2xl font-bold text-warm-900">
                {t("mission_title")}
              </h3>
              <p className="mt-4 text-warm-500">{t("mission_text")}</p>
            </Card>
          </AnimateIn>
          <AnimateIn direction="right" delay={0.2}>
            <Card className="p-8" hover={false}>
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-primary-100">
                <Eye className="h-7 w-7 text-primary-600" />
              </div>
              <h3 className="font-serif text-2xl font-bold text-warm-900">
                {t("vision_title")}
              </h3>
              <p className="mt-4 text-warm-500">{t("vision_text")}</p>
            </Card>
          </AnimateIn>
        </div>
      </Container>
    </section>
  );
}
