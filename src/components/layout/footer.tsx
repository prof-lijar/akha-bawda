"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { NAV_ITEMS, SOCIAL_LINKS } from "@/constants";
import { Container } from "./container";
import { Heart, Facebook, Instagram, Youtube, Send } from "lucide-react";
import { cn } from "@/lib/utils";

const socialIcons: Record<string, React.ElementType> = {
  Facebook,
  Instagram,
  Youtube,
};

export function Footer() {
  const t = useTranslations();
  const year = new Date().getFullYear();

  return (
    <footer className="bg-warm-900 text-warm-300">
      <Container className="py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="h-9 w-9 rounded-lg bg-primary-500 flex items-center justify-center">
                <Heart className="h-5 w-5 text-white fill-white" />
              </div>
              <span className="font-serif text-xl font-bold text-white">
                Akha Bawda
              </span>
            </div>
            <p className="text-sm leading-relaxed text-warm-400">
              {t("footer.description")}
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-white mb-4">
              {t("footer.quick_links")}
            </h3>
            <ul className="space-y-2">
              {NAV_ITEMS.slice(0, 6).map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-warm-400 hover:text-primary-300 transition-colors"
                  >
                    {t(item.label)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-white mb-4">
              {t("footer.connect")}
            </h3>
            <ul className="space-y-3">
              {SOCIAL_LINKS.map((link) => {
                const Icon = socialIcons[link.icon];
                return (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-sm text-warm-400 hover:text-primary-300 transition-colors"
                    >
                      {Icon && <Icon className="h-4 w-4" />}
                      {link.name}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-white mb-4">
              {t("footer.newsletter")}
            </h3>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="flex gap-2"
            >
              <input
                type="email"
                placeholder={t("footer.newsletter_placeholder")}
                className="flex-1 px-3 py-2 rounded-lg bg-warm-800 border border-warm-700 text-sm text-white placeholder:text-warm-500 focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
              <button
                type="submit"
                className="p-2 rounded-lg bg-primary-500 text-white hover:bg-primary-600 transition-colors"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </div>
        </div>
      </Container>

      <div className="border-t border-warm-800">
        <Container className="py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-center">
            <p className="text-sm text-warm-500">
              {t("footer.copyright", { year })}
            </p>
            <p className="text-xs text-warm-600 italic max-w-lg">
              {t("footer.verse")}
            </p>
          </div>
        </Container>
      </div>
    </footer>
  );
}
