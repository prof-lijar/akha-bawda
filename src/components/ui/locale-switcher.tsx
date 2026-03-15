"use client";

import { useLocale } from "next-intl";
import { useRouter, usePathname } from "@/i18n/navigation";
import { locales, localeNames, type Locale } from "@/i18n/config";
import { Globe } from "lucide-react";
import { cn } from "@/lib/utils";

interface LocaleSwitcherProps {
  className?: string;
}

export function LocaleSwitcher({ className }: LocaleSwitcherProps) {
  const locale = useLocale() as Locale;
  const router = useRouter();
  const pathname = usePathname();

  function handleChange(nextLocale: Locale) {
    router.replace(pathname, { locale: nextLocale });
  }

  return (
    <div className={cn("flex items-center gap-1", className)}>
      <Globe className="h-4 w-4 text-warm-500" />
      {locales.map((l) => (
        <button
          key={l}
          onClick={() => handleChange(l)}
          className={cn(
            "px-2 py-1 text-sm rounded-md transition-colors",
            l === locale
              ? "bg-primary-100 text-primary-700 font-medium"
              : "text-warm-500 hover:text-primary-600 hover:bg-warm-100"
          )}
        >
          {localeNames[l]}
        </button>
      ))}
    </div>
  );
}
