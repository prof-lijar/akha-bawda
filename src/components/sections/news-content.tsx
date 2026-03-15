"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Container } from "@/components/layout/container";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ImageWithFallback } from "@/components/ui/image-with-fallback";
import { NEWS_ITEMS } from "@/constants";

const FILTERS = [
  { key: "all", labelKey: "filter_all" },
  { key: "activities", labelKey: "filter_activities" },
  { key: "events", labelKey: "filter_events" },
  { key: "announcements", labelKey: "filter_announcements" },
] as const;

type FilterKey = (typeof FILTERS)[number]["key"];

export function NewsContent() {
  const t = useTranslations("news");
  const [activeFilter, setActiveFilter] = useState<FilterKey>("all");

  const filteredItems = NEWS_ITEMS.filter((item) => {
    if (activeFilter === "all") return true;
    const translatedCategory = t(item.categoryKey.replace("news.", "") as
      | "n1_category"
      | "n2_category"
      | "n3_category"
      | "n4_category"
      | "n5_category"
      | "n6_category");
    const filterLabel =
      activeFilter === "activities"
        ? t("filter_activities")
        : activeFilter === "events"
          ? t("filter_events")
          : t("filter_announcements");
    return translatedCategory === filterLabel;
  });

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

      <section className="bg-white py-20">
        <Container>
          <div className="mb-8 flex flex-wrap justify-center gap-2">
            {FILTERS.map(({ key, labelKey }) => (
              <button
                key={key}
                type="button"
                onClick={() => setActiveFilter(key)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  activeFilter === key
                    ? "bg-primary-500 text-white"
                    : "bg-warm-100 text-warm-600 hover:bg-warm-200"
                }`}
              >
                {t(labelKey)}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {filteredItems.map((item) => {
              const titleKey = item.titleKey.replace("news.", "") as
                | "n1_title"
                | "n2_title"
                | "n3_title"
                | "n4_title"
                | "n5_title"
                | "n6_title";
              const dateKey = item.dateKey.replace("news.", "") as
                | "n1_date"
                | "n2_date"
                | "n3_date"
                | "n4_date"
                | "n5_date"
                | "n6_date";
              const categoryKey = item.categoryKey.replace("news.", "") as
                | "n1_category"
                | "n2_category"
                | "n3_category"
                | "n4_category"
                | "n5_category"
                | "n6_category";
              const excerptKey = item.excerptKey.replace("news.", "") as
                | "n1_excerpt"
                | "n2_excerpt"
                | "n3_excerpt"
                | "n4_excerpt"
                | "n5_excerpt"
                | "n6_excerpt";
              return (
                <Card key={item.slug}>
                  <ImageWithFallback
                    src={item.image}
                    alt={t(titleKey)}
                    width={400}
                    height={192}
                    className="h-48 w-full object-cover"
                  />
                  <div className="p-6">
                    <Badge variant="secondary" className="mb-2">
                      {t(categoryKey)}
                    </Badge>
                    <h3 className="font-serif text-xl font-bold text-warm-900">
                      {t(titleKey)}
                    </h3>
                    <p className="mt-1 text-sm text-warm-400">{t(dateKey)}</p>
                    <p className="mt-3 text-warm-600">{t(excerptKey)}</p>
                    <Link
                      href={`/news/${item.slug}`}
                      className="mt-4 inline-block font-medium text-primary-600 hover:text-primary-700"
                    >
                      {t("read_more")}
                    </Link>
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
