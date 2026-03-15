"use client";

import { useTranslations } from "next-intl";
import { Heart, Users, BookOpen, Handshake } from "lucide-react";
import { cn } from "@/lib/utils";
import { Container } from "@/components/layout/container";
import { Card } from "@/components/ui/card";
import { SectionHeading } from "@/components/ui/section-heading";
import { ImageWithFallback } from "@/components/ui/image-with-fallback";
import { TEAM_MEMBERS, TIMELINE_EVENTS } from "@/constants";

const VALUE_ICONS = [
  { Icon: Heart, titleKey: "value1_title", textKey: "value1_text" },
  { Icon: Users, titleKey: "value2_title", textKey: "value2_text" },
  { Icon: BookOpen, titleKey: "value3_title", textKey: "value3_text" },
  { Icon: Handshake, titleKey: "value4_title", textKey: "value4_text" },
] as const;

export function AboutContent() {
  const t = useTranslations("about");

  return (
    <>
      {/* Section 1 - Page Header */}
      <section className="bg-gradient-to-br from-primary-900 to-primary-800 py-20">
        <Container className="flex flex-col items-center text-center">
          <h1 className="font-serif text-4xl text-white md:text-5xl">
            {t("page_title")}
          </h1>
          <p className="mt-4 text-primary-100">{t("page_subtitle")}</p>
        </Container>
      </section>

      {/* Section 2 - History */}
      <section className="bg-white py-20">
        <Container>
          <SectionHeading
            title={t("history_heading")}
            className="mb-12"
          />
          <p className="mx-auto max-w-3xl text-center leading-relaxed text-warm-600">
            {t("history_text")}
          </p>
        </Container>
      </section>

      {/* Section 3 - Timeline */}
      <section className="bg-warm-50 py-20">
        <Container>
          <SectionHeading
            title={t("timeline_heading")}
            className="mb-16"
          />
          <div className="relative">
            {/* Vertical line - hidden on mobile, visible md+ */}
            <div className="absolute left-1/2 top-0 hidden h-full w-0.5 -translate-x-1/2 bg-primary-200 md:block" />

            <div className="space-y-12 md:space-y-16">
              {TIMELINE_EVENTS.map((event, index) => {
                const isLeft = index % 2 === 0;
                const yearKey = event.yearKey.replace("about.", "");
                const textKey = event.textKey.replace("about.", "");
                return (
                  <div
                    key={event.yearKey}
                    className="relative flex flex-col gap-4 md:flex-row md:items-center"
                  >
                    {/* Mobile: badge + text, all left */}
                    <div className="flex items-center gap-4 md:hidden">
                      <div className="flex shrink-0 items-center justify-center rounded-full bg-primary-500 px-4 py-2 text-sm font-bold text-white">
                        {t(yearKey)}
                      </div>
                      <p className="text-warm-700">{t(textKey)}</p>
                    </div>
                    {/* Desktop: alternating left/right with badge on center line */}
                    <div className="hidden flex-1 md:block md:pr-8 md:text-right">
                      {isLeft && <p className="text-warm-700">{t(textKey)}</p>}
                    </div>
                    <div className="relative z-10 hidden shrink-0 items-center justify-center rounded-full bg-primary-500 px-4 py-2 text-sm font-bold text-white md:flex">
                      {t(yearKey)}
                    </div>
                    <div className="hidden flex-1 md:block md:pl-8 md:text-left">
                      {!isLeft && <p className="text-warm-700">{t(textKey)}</p>}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </Container>
      </section>

      {/* Section 4 - Core Values */}
      <section className="bg-white py-20">
        <Container>
          <SectionHeading
            title={t("values_heading")}
            className="mb-16"
          />
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {VALUE_ICONS.map(({ Icon, titleKey, textKey }) => (
              <Card key={titleKey} className="p-8" hover={false}>
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-primary-100">
                  <Icon className="h-7 w-7 text-primary-600" />
                </div>
                <h3 className="font-serif text-xl font-bold text-warm-900">
                  {t(titleKey)}
                </h3>
                <p className="mt-3 text-warm-600">{t(textKey)}</p>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      {/* Section 5 - Team */}
      <section className="bg-warm-50 py-20">
        <Container>
          <SectionHeading
            title={t("team_heading")}
            subtitle={t("team_subtitle")}
            className="mb-16"
          />
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {TEAM_MEMBERS.map((member) => (
              <Card key={member.nameKey} className="p-8 text-center" hover={false}>
                <div className="flex justify-center">
                  <ImageWithFallback
                    src={member.image}
                    alt={t(member.nameKey.replace("about.", ""))}
                    width={96}
                    height={96}
                    className="h-24 w-24 rounded-full object-cover"
                  />
                </div>
                <h3 className="mt-4 font-serif text-lg font-bold text-warm-900">
                  {t(member.nameKey.replace("about.", ""))}
                </h3>
                <p className="mt-1 text-primary-500">
                  {t(member.roleKey.replace("about.", ""))}
                </p>
                <p className="mt-3 text-sm text-warm-600">
                  {t(member.bioKey.replace("about.", ""))}
                </p>
              </Card>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
