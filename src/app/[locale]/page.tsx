import type { Metadata } from "next";

import { notFound } from "next/navigation";

import { HomePage } from "@/components/home-page";
import { getSiteContent } from "@/data/site-content";
import { locales, type Locale, isLocale } from "@/i18n/config";

type LocalePageProps = {
  params: {
    locale: string;
  };
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export function generateMetadata({ params }: LocalePageProps): Metadata {
  if (!isLocale(params.locale)) {
    return {};
  }

  const locale = params.locale as Locale;
  const content = getSiteContent(locale);

  return {
    title: content.metadata.title,
    description: content.metadata.description,
    alternates: {
      canonical: `/${locale}`,
      languages: {
        en: "/en",
        es: "/es"
      }
    },
    openGraph: {
      title: content.metadata.openGraphTitle,
      description: content.metadata.openGraphDescription,
      url: `https://alonsoalcuadrado.com/${locale}`,
      siteName: "alonsoalcuadrado.com",
      type: "website",
      locale: locale === "es" ? "es_MX" : "en_US"
    },
    twitter: {
      card: "summary_large_image",
      title: content.metadata.twitterTitle,
      description: content.metadata.twitterDescription
    }
  };
}

export default function LocalePage({ params }: LocalePageProps) {
  if (!isLocale(params.locale)) {
    notFound();
  }

  return <HomePage locale={params.locale} />;
}
