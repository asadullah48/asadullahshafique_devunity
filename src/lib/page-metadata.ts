import type { Metadata } from "next";
import { OG_IMAGE } from "@/lib/article-seo";
import { BASE_URL } from "@/lib/seo";

/** Metadata for a page that exists at both `path` and `/ar{path}`. */
export function bilingualMetadata(locale: "en" | "ar", path: string, title: string, description: string): Metadata {
  const url = locale === "ar" ? `/ar${path}` : path;
  return {
    title,
    description,
    alternates: { canonical: url, languages: { en: path, ar: `/ar${path}`, "x-default": path } },
    // Own openGraph, or the root layout's (homepage url + title) is inherited.
    openGraph: { title, description, type: "website", url: `${BASE_URL}${url}`, images: [OG_IMAGE] },
    twitter: { card: "summary_large_image", title, description, images: [OG_IMAGE] },
  };
}
