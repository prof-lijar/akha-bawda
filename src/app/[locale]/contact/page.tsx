import { setRequestLocale } from "next-intl/server";
import { ContactContent } from "@/components/sections/contact-content";

export const metadata = {
  title: "Contact Us",
};

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return <ContactContent />;
}
