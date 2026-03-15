import { setRequestLocale } from "next-intl/server";
import { DonateContent } from "@/components/sections/donate-content";

export const metadata = {
  title: "Support Our Mission",
};

export default async function DonatePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return <DonateContent />;
}
