"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import { Container } from "@/components/layout/container";
import { AnimateIn } from "@/components/ui/animate-in";

export function CtaBanner() {
  const t = useTranslations("cta");

  return (
    <section className="bg-gradient-to-r from-secondary-500 to-secondary-600 py-20">
      <Container>
        <AnimateIn>
          <div className="flex flex-col items-center text-center">
            <h2 className="font-serif text-3xl font-bold text-white">
              {t("heading")}
            </h2>
            <p className="mt-4 max-w-2xl text-secondary-100">{t("text")}</p>
            <Link
              href="/donate"
              className={cn(
                "mt-8 inline-flex items-center justify-center gap-2 rounded-lg px-6 py-3 text-base font-medium transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-secondary-300 focus:ring-offset-2",
                "bg-white text-secondary-600 hover:bg-secondary-50"
              )}
            >
              {t("button")}
            </Link>
          </div>
        </AnimateIn>
      </Container>
    </section>
  );
}
