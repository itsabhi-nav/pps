import { notFound } from "next/navigation";
import { getDict } from "@/i18n";
import { isLang, type Lang } from "@/lib/site";

export async function load(params: Promise<{ lang: string }>) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  return { lang: lang as Lang, d: getDict(lang as Lang) };
}
