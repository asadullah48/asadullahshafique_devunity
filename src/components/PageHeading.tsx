"use client";

import { useLocale } from "@/context/LocaleContext";

/** The page's only h1. Screen-reader only: the first section already shows a visible title. */
export default function PageHeading({ k }: { k: string }) {
  const { t } = useLocale();
  return <h1 className="sr-only">{t(k)}</h1>;
}
