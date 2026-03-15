"use client";

import { useTranslations } from "next-intl";
import {
  Home,
  BookOpen,
  Church,
  Heart,
  Wrench,
  Music,
  type LucideIcon,
} from "lucide-react";
import { Container } from "@/components/layout/container";
import { Card } from "@/components/ui/card";
import { SERVICES } from "@/constants";

const ICON_MAP: Record<string, LucideIcon> = {
  Home,
  BookOpen,
  Church,
  Heart,
  Wrench,
  Music,
};

export function ServicesContent() {
  const t = useTranslations("services");

  return (
    <>
      {/* Header */}
      <section className="bg-gradient-to-br from-primary-900 to-primary-800 py-20">
        <Container className="flex flex-col items-center text-center">
          <h1 className="font-serif text-4xl text-white md:text-5xl">
            {t("page_title")}
          </h1>
          <p className="mt-4 text-primary-100">{t("page_subtitle")}</p>
        </Container>
      </section>

      {/* Services Grid */}
      <section className="bg-white py-20">
        <Container>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service) => {
              const IconComponent = ICON_MAP[service.icon] ?? Home;
              return (
                <Card key={service.titleKey} className="p-8" hover={false}>
                  <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-primary-100">
                    <IconComponent className="h-7 w-7 text-primary-600" />
                  </div>
                  <h3 className="font-serif text-xl font-bold text-warm-900">
                    {t(service.titleKey.replace("services.", ""))}
                  </h3>
                  <p className="mt-3 text-warm-600">
                    {t(service.descKey.replace("services.", ""))}
                  </p>
                </Card>
              );
            })}
          </div>
        </Container>
      </section>
    </>
  );
}
