import { setRequestLocale } from "next-intl/server";
import { StudentsContent } from "@/components/sections/students-content";

export const metadata = {
  title: "Our Students",
};

export default async function StudentsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return <StudentsContent />;
}
