"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Facebook,
  Instagram,
  Youtube,
} from "lucide-react";
import { Container } from "@/components/layout/container";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  contactFormSchema,
  type ContactFormData,
} from "@/lib/validations";
import { SOCIAL_LINKS } from "@/constants";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Facebook,
  Instagram,
  Youtube,
};

export function ContactContent() {
  const t = useTranslations("contact");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
  });

  const onSubmit = () => {
    setIsSubmitted(true);
  };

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
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
            <div>
              {isSubmitted ? (
                <p className="rounded-lg bg-primary-50 p-4 text-primary-700">
                  {t("form_success")}
                </p>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                  <div>
                    <label className="mb-1 block text-sm font-medium text-warm-700">
                      {t("form_name")}
                    </label>
                    <input
                      {...register("name")}
                      className="w-full rounded-lg border border-warm-300 px-4 py-3 transition-colors focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-300"
                    />
                    {errors.name && (
                      <p className="mt-1 text-sm text-red-500">
                        {errors.name.message}
                      </p>
                    )}
                  </div>
                  <div>
                    <label className="mb-1 block text-sm font-medium text-warm-700">
                      {t("form_email")}
                    </label>
                    <input
                      {...register("email")}
                      type="email"
                      className="w-full rounded-lg border border-warm-300 px-4 py-3 transition-colors focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-300"
                    />
                    {errors.email && (
                      <p className="mt-1 text-sm text-red-500">
                        {errors.email.message}
                      </p>
                    )}
                  </div>
                  <div>
                    <label className="mb-1 block text-sm font-medium text-warm-700">
                      {t("form_subject")}
                    </label>
                    <input
                      {...register("subject")}
                      className="w-full rounded-lg border border-warm-300 px-4 py-3 transition-colors focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-300"
                    />
                    {errors.subject && (
                      <p className="mt-1 text-sm text-red-500">
                        {errors.subject.message}
                      </p>
                    )}
                  </div>
                  <div>
                    <label className="mb-1 block text-sm font-medium text-warm-700">
                      {t("form_message")}
                    </label>
                    <textarea
                      {...register("message")}
                      rows={4}
                      className="w-full rounded-lg border border-warm-300 px-4 py-3 transition-colors focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-300"
                    />
                    {errors.message && (
                      <p className="mt-1 text-sm text-red-500">
                        {errors.message.message}
                      </p>
                    )}
                  </div>
                  <Button type="submit">{t("form_submit")}</Button>
                </form>
              )}
            </div>

            <div>
              <Card className="p-8">
                <h3 className="mb-6 font-serif text-xl font-bold text-warm-900">
                  {t("info_heading")}
                </h3>
                <div className="space-y-4">
                  <div className="flex gap-3">
                    <MapPin className="h-5 w-5 shrink-0 text-primary-500" />
                    <p className="text-warm-600">{t("info_address")}</p>
                  </div>
                  <div className="flex gap-3">
                    <Phone className="h-5 w-5 shrink-0 text-primary-500" />
                    <p className="text-warm-600">{t("info_phone")}</p>
                  </div>
                  <div className="flex gap-3">
                    <Mail className="h-5 w-5 shrink-0 text-primary-500" />
                    <p className="text-warm-600">{t("info_email")}</p>
                  </div>
                  <div className="flex gap-3">
                    <Clock className="h-5 w-5 shrink-0 text-primary-500" />
                    <p className="text-warm-600">{t("info_hours")}</p>
                  </div>
                </div>
                <div className="mt-8">
                  <h4 className="mb-3 font-medium text-warm-800">
                    {t("social_heading")}
                  </h4>
                  <div className="flex gap-3">
                    {SOCIAL_LINKS.map((link) => {
                      const Icon = iconMap[link.icon];
                      return (
                        <a
                          key={link.name}
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="rounded-full p-2 text-warm-600 transition-colors hover:bg-warm-100 hover:text-primary-500"
                          aria-label={link.name}
                        >
                          {Icon && <Icon className="h-5 w-5" />}
                        </a>
                      );
                    })}
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
