import { setRequestLocale } from "next-intl/server";
import { NewsContent } from "@/components/sections/news-content";

export const metadata = {
  title: "News & Activities",
};

export default async function NewsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return <NewsContent />;
}
