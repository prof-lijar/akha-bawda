"use client";

import { useTranslations } from "next-intl";
import { CheckCircle } from "lucide-react";
import { Container } from "@/components/layout/container";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ImageWithFallback } from "@/components/ui/image-with-fallback";
import { Link } from "@/i18n/navigation";
import { DONATION_TIERS } from "@/constants";

export function DonateContent() {
  const t = useTranslations("donate");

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

      <section className="py-8">
        <Container>
          <p className="max-w-2xl mx-auto text-center text-warm-600 text-lg">
            {t("intro")}
          </p>
        </Container>
      </section>

      <section className="bg-white py-12">
        <Container>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {DONATION_TIERS.map((tier, index) => {
              const titleKey = tier.titleKey.replace(
                "donate.",
                ""
              ) as "tier1_title" | "tier2_title" | "tier3_title";
              const amountKey = tier.amountKey.replace(
                "donate.",
                ""
              ) as "tier1_amount" | "tier2_amount" | "tier3_amount";
              const descKey = tier.descKey.replace(
                "donate.",
                ""
              ) as "tier1_desc" | "tier2_desc" | "tier3_desc";
              const isSponsor = index === 1;

              return (
                <Card
                  key={tier.titleKey}
                  className={`relative p-8 text-center ${
                    isSponsor ? "border-2 border-primary-500 ring-2 ring-primary-200" : ""
                  }`}
                >
                  {isSponsor && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-primary-500 px-3 py-0.5 text-sm font-medium text-white">
                      {t("most_popular")}
                    </span>
                  )}
                  <h3 className="font-serif text-xl font-bold text-warm-900">
                    {t(titleKey)}
                  </h3>
                  <p className="mt-2 text-3xl font-bold text-primary-500">
                    {t(amountKey)}
                  </p>
                  <p className="mt-4 text-warm-600">{t(descKey)}</p>
                </Card>
              );
            })}
          </div>
        </Container>
      </section>

      <section className="bg-warm-50 py-16">
        <Container>
          <Card className="p-8">
            <h3 className="font-serif text-2xl font-bold text-warm-900">
              {t("bank_heading")}
            </h3>
            <ul className="mt-4 space-y-2 text-warm-600">
              <li>{t("bank_name")}</li>
              <li>{t("bank_account")}</li>
              <li>{t("bank_swift")}</li>
            </ul>
            <p className="mt-4 text-sm text-warm-500">{t("bank_note")}</p>
          </Card>
        </Container>
      </section>

      <section className="bg-white py-16">
        <Container>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
            <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
              <ImageWithFallback
                src="/images/donate/sponsor.jpg"
                alt="Sponsor a child"
                width={600}
                height={450}
                className="h-full w-full object-cover"
              />
            </div>
            <div>
              <h3 className="font-serif text-2xl font-bold text-warm-900">
                {t("sponsor_heading")}
              </h3>
              <p className="mt-4 text-warm-600">{t("sponsor_text")}</p>
              <Link href="/contact" className="mt-6 inline-block">
                <Button>{t("sponsor_button")}</Button>
              </Link>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-warm-50 py-16">
        <Container>
          <h3 className="font-serif text-2xl font-bold text-warm-900">
            {t("other_heading")}
          </h3>
          <ul className="mt-6 space-y-3">
            <li className="flex items-start gap-3">
              <CheckCircle className="h-6 w-6 shrink-0 text-primary-500" />
              <span className="text-warm-600">{t("other1")}</span>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle className="h-6 w-6 shrink-0 text-primary-500" />
              <span className="text-warm-600">{t("other2")}</span>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle className="h-6 w-6 shrink-0 text-primary-500" />
              <span className="text-warm-600">{t("other3")}</span>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle className="h-6 w-6 shrink-0 text-primary-500" />
              <span className="text-warm-600">{t("other4")}</span>
            </li>
          </ul>
        </Container>
      </section>
    </>
  );
}
