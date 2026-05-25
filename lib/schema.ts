import { OPENING_HOURS, SERVICE_AREA, SITE, getSiteUrl } from "./site";

export function getLocalBusinessJsonLd() {
  const openingHoursSpecification = OPENING_HOURS.filter(
    (row): row is (typeof OPENING_HOURS)[number] & {
      schema: { dayOfWeek: string; opens: string; closes: string };
    } => "opens" in row.schema,
  ).map((row) => ({
    "@type": "OpeningHoursSpecification",
    dayOfWeek: `https://schema.org/${row.schema.dayOfWeek}`,
    opens: row.schema.opens,
    closes: row.schema.closes,
  }));

  return {
    "@context": "https://schema.org",
    "@type": "HealthClub",
    "@id": `${getSiteUrl()}/#organization`,
    name: SITE.name,
    description: SITE.description,
    url: getSiteUrl(),
    telephone: `+48${SITE.phoneHref.replace("+48", "")}`,
    image: `${getSiteUrl()}/images/LogoSilownia.webp`,
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE.address.street,
      addressLocality: SITE.address.city,
      postalCode: SITE.address.postalCode,
      addressRegion: SITE.address.region,
      addressCountry: SITE.address.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: SITE.geo.latitude,
      longitude: SITE.geo.longitude,
    },
    openingHoursSpecification,
    sameAs: [SITE.social.facebook, SITE.social.instagram],
    founder: {
      "@type": "Person",
      name: SITE.owner,
    },
    areaServed: SERVICE_AREA.map((place) => ({
      "@type": "City",
      name: place.name,
      containedInPlace: {
        "@type": "AdministrativeArea",
        name: SITE.address.region,
      },
    })),
  };
}

export function getWebPageJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${getSiteUrl()}/#webpage`,
    url: getSiteUrl(),
    name: `Siłownia ${SITE.name} — Myszyniec i okolice (Kadzidło, Rozogi, Łyse)`,
    description: SITE.description,
    inLanguage: "pl-PL",
    isPartOf: { "@id": `${getSiteUrl()}/#organization` },
    about: SERVICE_AREA.map((place) => ({
      "@type": "Place",
      name: place.name,
    })),
  };
}

export function getFaqJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Gdzie jest siłownia dla mieszkańców Kadzidła, Rozóg i Łysych?",
        acceptedAnswer: {
          "@type": "Answer",
          text: `${SITE.name} znajduje się w centrum Myszyńca przy ${SITE.address.full}.
          To wygodna siłownia dla osób z Kadzidła, Rozóg, Łysych oraz okolicznych miejscowości — wystarczy krótki dojazd samochodem. Telefon: ${SITE.phone}.`,
        },
      },
      {
        "@type": "Question",
        name: "Czy siłownia w Myszyńcu ma treningi personalne?",
        acceptedAnswer: {
          "@type": "Answer",
          text: `Tak — w ${SITE.name} prowadzone są treningi personalne (65 zł/godz.) oraz treningi grupowe (55 zł/godz.). Zapisy i informacje: ${SITE.phone}.`,
        },
      },
    ],
  };
}
