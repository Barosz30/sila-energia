import type { Metadata, Viewport } from "next";
import { GoogleAnalytics } from "@next/third-parties/google";
import { Oswald, Source_Sans_3 } from "next/font/google";
import { getFaqJsonLd, getLocalBusinessJsonLd, getWebPageJsonLd } from "@/lib/schema";
import { SITE, getSiteUrl } from "@/lib/site";
import "@/styles/globals.scss";

const oswald = Oswald({
  subsets: ["latin", "latin-ext"],
  variable: "--font-oswald",
  display: "swap",
  weight: ["500", "600", "700"],
});

const sourceSans = Source_Sans_3({
  subsets: ["latin", "latin-ext"],
  variable: "--font-source-sans",
  display: "swap",
  weight: ["400", "600", "700"],
});

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `Siłownia ${SITE.name} Myszyniec | Kadzidło, Rozogi, Łyse i okolice`,
    template: `%s | ${SITE.name}`,
  },
  description: SITE.description,
  keywords: [...SITE.keywords],
  authors: [{ name: SITE.owner }],
  creator: SITE.owner,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "pl_PL",
    url: siteUrl,
    siteName: SITE.name,
    title: `Siłownia ${SITE.name} — Myszyniec, Kadzidło, Rozogi, Łyse`,
    description: SITE.description,
    images: [
      {
        url: "/images/LogoSilownia.webp",
        width: 800,
        height: 800,
        alt: `Logo siłowni ${SITE.name} w Myszyńcu`,
      },
      {
        url: "/images/SilowniaInside.webp",
        width: 1920,
        height: 1281,
        alt: `Sala treningowa ${SITE.name} Myszyniec`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `Siłownia ${SITE.name} — Myszyniec i okolice`,
    description: SITE.description,
    images: ["/images/SilowniaInside.webp"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  category: "fitness",
};

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const gaId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
  const jsonLd = [getLocalBusinessJsonLd(), getWebPageJsonLd(), getFaqJsonLd()];

  return (
    <html
      lang="pl"
      className={`${oswald.variable} ${sourceSans.variable}`}
      suppressHydrationWarning
    >
      <body suppressHydrationWarning>
        <a className="skip-link" href="#main">
          Przejdź do treści
        </a>
        {children}
        {jsonLd.map((data) => (
          <script
            key={data["@type"] as string}
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
          />
        ))}
        {gaId ? <GoogleAnalytics gaId={gaId} /> : null}
      </body>
    </html>
  );
}
