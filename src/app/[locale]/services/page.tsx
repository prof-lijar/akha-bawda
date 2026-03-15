import { setRequestLocale } from "next-intl/server";
import { ServicesContent } from "@/components/sections/services-content";

export const metadata = {
  title: "Our Services",
};

export default async function ServicesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return <ServicesContent />;
}
