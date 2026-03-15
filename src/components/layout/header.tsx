"use client";

import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { NAV_ITEMS } from "@/constants";
import { Container } from "./container";
import { MobileNav } from "./mobile-nav";
import { LocaleSwitcher } from "@/components/ui/locale-switcher";
import { Button } from "@/components/ui/button";
import { useScrollPosition } from "@/hooks/use-scroll-position";
import { Heart } from "lucide-react";
import { cn } from "@/lib/utils";

export function Header() {
  const t = useTranslations();
  const pathname = usePathname();
  const scrollY = useScrollPosition();
  const isScrolled = scrollY > 10;

  const mainNav = NAV_ITEMS.filter(
    (item) => item.href !== "/donate"
  );

  return (
    <header
      className={cn(
        "sticky top-0 z-50 transition-all duration-300",
        isScrolled
          ? "bg-white/95 backdrop-blur-md shadow-sm"
          : "bg-white"
      )}
    >
      <Container>
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="h-9 w-9 rounded-lg bg-primary-500 flex items-center justify-center">
              <Heart className="h-5 w-5 text-white fill-white" />
            </div>
            <span className="font-serif text-xl font-bold text-warm-900 group-hover:text-primary-600 transition-colors">
              Akha Bawda
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-1">
            {mainNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "px-3 py-2 rounded-lg text-sm font-medium transition-colors",
                  pathname === item.href
                    ? "text-primary-600 bg-primary-50"
                    : "text-warm-600 hover:text-primary-600 hover:bg-warm-100"
                )}
              >
                {t(item.label)}
              </Link>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-3">
            <LocaleSwitcher />
            <Link href="/donate">
              <Button size="sm" className="gap-1.5">
                <Heart className="h-4 w-4" />
                {t("nav.donate")}
              </Button>
            </Link>
          </div>

          <MobileNav />
        </div>
      </Container>
    </header>
  );
}
