export const SITE = {
  name: "Siła Energia",
  tagline: "Twoja siła. Twoja energia.",
  description:
    "Siłownia Siła Energia w centrum Myszyńca — kameralna sala, karnety i treningi personalne. Wygodny dojazd z Kadzidła, Rozóg, Łysych i okolicznych miejscowości powiatu ostrołęckiego. Beata Drężek.",
  owner: "Beata Drężek",
  /** Dopełniacz / biernik po „przez”, „u” itd. */
  ownerAccusative: "Beatę Drężek",
  phone: "516 439 916",
  phoneHref: "+48516439916",
  address: {
    street: "Stacha Konwy 27",
    postalCode: "07-430",
    city: "Myszyniec",
    region: "powiat ostrołęcki",
    voivodeship: "mazowieckie",
    country: "PL",
    full: "Stacha Konwy 27, 07-430 Myszyniec",
  },
  geo: {
    latitude: 53.3794,
    longitude: 21.3496,
  },
  social: {
    facebook:
      "https://www.facebook.com/p/Energia-vs-Si%C5%82a-61563470183245/",
    instagram: "https://www.instagram.com/energiavssila",
  },
  maps: {
    embed:
      "https://maps.google.com/maps?q=Stacha+Konwy+27,+07-430+Myszyniec,+Poland&hl=pl&z=16&output=embed",
    directions:
      "https://www.google.com/maps/dir/?api=1&destination=Stacha+Konwy+27,+07-430+Myszyniec,+Poland&travelmode=driving",
    place:
      "https://www.google.com/maps/search/?api=1&query=Stacha+Konwy+27,+07-430+Myszyniec,+Poland",
  },
  keywords: [
    "siłownia Myszyniec",
    "siłownia Kadzidło",
    "siłownia Rozogi",
    "siłownia Łyse",
    "siłownia okolice Myszyńca",
    "siłownia powiat ostrołęcki",
    "fitness Myszyniec",
    "fitness Kadzidło",
    "trening personalny Myszyniec",
    "trening personalny Kadzidło",
    "karnet siłownia Myszyniec",
    "siłownia Czarnia",
    "Siła Energia",
    "siłownia centrum Myszyniec",
    "siłownia 07-430",
  ],
} as const;

/** Miejscowości w zasięgu dojazdu — SEO lokalne + treść na stronie */
export const SERVICE_AREA = [
  {
    name: "Myszyniec",
    role: "primary" as const,
    note: "Centrum miasta — siedziba siłowni",
  },
  {
    name: "Kadzidło",
    role: "nearby" as const,
    note: "Krótki dojazd do Myszyńca",
  },
  {
    name: "Rozogi",
    role: "nearby" as const,
    note: "Dogodna trasa samochodem",
  },
  {
    name: "Łyse",
    role: "nearby" as const,
    note: "Siłownia w pobliżu gminy",
  },
  {
    name: "Czarnia",
    role: "nearby" as const,
    note: "Okolice powiatu ostrołęckiego",
  },
] as const;

/** Nazwy miejscowości (bez Myszyńca) do zdań w treści */
export const NEARBY_TOWN_NAMES = SERVICE_AREA.filter((t) => t.role !== "primary").map(
  (t) => t.name,
);

export function formatNearbyTownsList(): string {
  const towns = NEARBY_TOWN_NAMES;
  if (towns.length <= 1) return towns[0] ?? "";
  if (towns.length === 2) return `${towns[0]} i ${towns[1]}`;
  return `${towns.slice(0, -1).join(", ")} i ${towns[towns.length - 1]}`;
}

export const OPENING_HOURS = [
  { day: "Poniedziałek", hours: "09:00–22:00", schema: { dayOfWeek: "Monday", opens: "09:00", closes: "22:00" } },
  { day: "Wtorek", hours: "09:00–22:00", schema: { dayOfWeek: "Tuesday", opens: "09:00", closes: "22:00" } },
  { day: "Środa", hours: "09:00–22:00", schema: { dayOfWeek: "Wednesday", opens: "09:00", closes: "22:00" } },
  { day: "Czwartek", hours: "09:00–22:00", schema: { dayOfWeek: "Thursday", opens: "09:00", closes: "22:00" } },
  { day: "Piątek", hours: "09:00–22:00", schema: { dayOfWeek: "Friday", opens: "09:00", closes: "22:00" } },
  { day: "Sobota", hours: "13:00–18:00", schema: { dayOfWeek: "Saturday", opens: "13:00", closes: "18:00" } },
  { day: "Niedziela", hours: "Zamknięte", closed: true as const, schema: { dayOfWeek: "Sunday" } },
] as const;

export const PRICING = [
  { name: "Karnet Open", price: "190 zł", note: "Nielimitowane wejścia w godzinach otwarcia" },
  {
    name: "Karnet Open — status ucznia",
    price: "150 zł",
    note: "Dla niepełnoletnich z ważną legitymacją",
  },
  { name: "6 wejść", price: "150 zł", note: "Pakiet 6 wizyt" },
  { name: "8 wejść", price: "170 zł", note: "Pakiet 8 wizyt" },
  { name: "Jednorazowe wejście", price: "30 zł", note: "Jedna wizyta" },
  { name: "Trening personalny", price: "65 zł / godz.", note: "Indywidualnie z trenerem" },
  {
    name: "Trening personalny grupowy",
    price: "55 zł / godz.",
    note: "Trening w małej grupie",
  },
] as const;

export const NAV_ITEMS = [
  { id: "o-nas", label: "O nas" },
  { id: "okolice", label: "Dojazd" },
  { id: "sala", label: "Sala" },
  { id: "cennik", label: "Cennik" },
  { id: "godziny", label: "Godziny" },
  { id: "kontakt", label: "Kontakt" },
] as const;

export function getSiteUrl(): string {
  const url = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (url) return url.replace(/\/$/, "");
  return "https://sila-energia.vercel.app";
}
