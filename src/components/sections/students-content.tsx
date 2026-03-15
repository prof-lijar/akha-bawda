"use client";

import { useTranslations } from "next-intl";
import { Award, GraduationCap, Trophy } from "lucide-react";
import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ImageWithFallback } from "@/components/ui/image-with-fallback";
import { STUDENTS } from "@/constants";

const ACHIEVEMENTS = [
  { icon: Award, titleKey: "a1_title", descKey: "a1_desc" },
  { icon: GraduationCap, titleKey: "a2_title", descKey: "a2_desc" },
  { icon: Trophy, titleKey: "a3_title", descKey: "a3_desc" },
] as const;

export function StudentsContent() {
  const t = useTranslations("students");

  return (
    <>
      <header className="bg-gradient-to-br from-primary-900 to-primary-800 py-20">
        <Container className="text-center">
          <h1 className="font-serif text-4xl font-bold text-white md:text-5xl">
            {t("page_title")}
          </h1>
          <p className="mt-4 text-primary-100">{t("page_subtitle")}</p>
        </Container>
      </header>

      <section className="bg-secondary-50 py-16">
        <Container>
          <SectionHeading
            title={t("achievements_heading")}
            subtitle={t("achievements_subtitle")}
            className="mb-12"
          />
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {ACHIEVEMENTS.map(({ icon: Icon, titleKey, descKey }) => (
              <Card key={titleKey} className="p-6" hover={false}>
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-secondary-100">
                  <Icon className="h-7 w-7 text-secondary-600" />
                </div>
                <h3 className="font-serif text-xl font-bold text-warm-900">
                  {t(titleKey)}
                </h3>
                <p className="mt-2 text-warm-600">{t(descKey)}</p>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-white py-20">
        <Container>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {STUDENTS.map((student) => {
              const nameKey = student.nameKey.replace("students.", "") as
                | "s1_name"
                | "s2_name"
                | "s3_name"
                | "s4_name"
                | "s5_name"
                | "s6_name";
              const ageKey = student.ageKey.replace("students.", "") as
                | "s1_age"
                | "s2_age"
                | "s3_age"
                | "s4_age"
                | "s5_age"
                | "s6_age";
              const storyKey = student.storyKey.replace("students.", "") as
                | "s1_story"
                | "s2_story"
                | "s3_story"
                | "s4_story"
                | "s5_story"
                | "s6_story";
              return (
                <Card key={student.nameKey}>
                  <ImageWithFallback
                    src={student.image}
                    alt={t(nameKey)}
                    width={400}
                    height={192}
                    className="h-48 w-full object-cover"
                  />
                  <div className="p-6">
                    <h3 className="font-serif text-xl font-bold text-warm-900">
                      {t(nameKey)}
                    </h3>
                    <Badge variant="primary" className="mt-2">
                      {t(ageKey)}
                    </Badge>
                    <p className="mt-4 text-warm-600">{t(storyKey)}</p>
                  </div>
                </Card>
              );
            })}
          </div>
        </Container>
      </section>
    </>
  );
}
