"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { Container } from "@/components/layout/container";

const buttonBase =
  "inline-flex items-center justify-center gap-2 rounded-lg px-6 py-3 text-base font-medium transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-primary-300 focus:ring-offset-2";

export function Hero() {
  const t = useTranslations("hero");

  return (
    <section
      className={cn(
        "relative flex min-h-[90vh] flex-col items-center justify-center overflow-hidden",
        "bg-gradient-to-br from-primary-900 via-primary-800 to-primary-950"
      )}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(255,255,255,0.05),transparent_50%)]" />

      <Container className="relative z-10 flex flex-col items-center text-center">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="font-serif text-4xl font-bold text-white md:text-6xl"
        >
          {t("tagline")}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="mt-6 max-w-2xl text-lg text-primary-100"
        >
          {t("subtitle")}
        </motion.p>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="mt-6 text-sm italic text-primary-200/80"
        >
          {t("verse")}
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <Link
            href="/about"
            className={cn(
              buttonBase,
              "border-2 border-white text-white hover:bg-white/10"
            )}
          >
            {t("cta_learn")}
          </Link>
          <Link
            href="/donate"
            className={cn(
              buttonBase,
              "bg-secondary-500 text-white hover:bg-secondary-600"
            )}
          >
            {t("cta_donate")}
          </Link>
        </motion.div>
      </Container>
    </section>
  );
}
