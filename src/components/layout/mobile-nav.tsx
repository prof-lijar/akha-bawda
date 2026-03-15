"use client";

import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { NAV_ITEMS } from "@/constants";
import { LocaleSwitcher } from "@/components/ui/locale-switcher";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

export function MobileNav() {
  const [isOpen, setIsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const t = useTranslations();
  const pathname = usePathname();

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const overlay = isOpen && mounted && typeof document !== "undefined" && (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Mobile menu"
      className="fixed inset-0 top-16 z-[9999]"
      style={{ backgroundColor: "#ffffff" }}
    >
      <nav className="flex flex-col items-end p-6 space-y-1 h-full">
        {NAV_ITEMS.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "text-left px-4 py-3 rounded-lg text-base font-medium transition-colors min-w-[8rem]",
              pathname === item.href
                ? "bg-primary-50 text-primary-700"
                : "text-warm-600 hover:bg-warm-100 hover:text-primary-600"
            )}
          >
            {t(item.label)}
          </Link>
        ))}
        <div className="pt-4 border-t border-warm-200 mt-4">
          <LocaleSwitcher />
        </div>
      </nav>
    </div>
  );

  return (
    <div className="lg:hidden">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="p-2 text-warm-700 hover:text-primary-500 transition-colors"
        aria-label={isOpen ? "Close menu" : "Open menu"}
      >
        {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
      </button>
      {mounted && overlay && createPortal(overlay, document.body)}
    </div>
  );
}
