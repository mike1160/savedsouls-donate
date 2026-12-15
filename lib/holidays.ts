/**
 * Feestdagenkalender voor de feestdagen-pop-up (HolidayPopup).
 * Bewust weggelaten: Offerfeest (slachtfeest) en ramadan.
 */

export const HOLIDAY_IDS = [
  "newyear", "epiphany", "easter", "ascension", "pentecost", "allsaints",
  "halloween", "sinterklaas", "christmas",
  "makha", "songkran", "visakha", "asalha", "okphansa", "loykrathong",
  "islamicnewyear", "mawlid", "eidfitr",
] as const;

export type HolidayId = (typeof HOLIDAY_IDS)[number];

export type ActiveHoliday = {
  id: HolidayId;
  /** Uniek per viering, bv. "newyear-2027" (27 dec 2026 t/m 8 jan 2027). */
  key: string;
};

/**
 * Boeddhistische feestdagen volgen de Thaise maankalender (volle maan) en staan daarom in een tabel.
 * LET OP: loopt t/m 2030. Vul bij met de officiële Thaise data; zonder rij verschijnt er geen pop-up.
 */
const BUDDHIST_DATES: Record<
  number,
  Record<"makha" | "visakha" | "asalha" | "okphansa" | "loykrathong", string>
> = {
  2027: { makha: "02-21", visakha: "05-20", asalha: "07-18", okphansa: "10-15", loykrathong: "11-14" },
  2028: { makha: "02-10", visakha: "05-08", asalha: "07-06", okphansa: "10-03", loykrathong: "11-02" },
  2029: { makha: "02-28", visakha: "05-27", asalha: "07-25", okphansa: "10-22", loykrathong: "11-21" },
  2030: { makha: "02-18", visakha: "05-17", asalha: "07-15", okphansa: "10-11", loykrathong: "11-10" },
};

const DAY_MS = 86_400_000;

/** Dagnummer zonder tijd/tijdzone, zodat zomertijd geen dag verschuift. */
function dayNumber(year: number, month: number, day: number): number {
  return Math.round(Date.UTC(year, month - 1, day) / DAY_MS);
}

/** Eerste paasdag (gregoriaans, Meeus/Jones/Butcher). */
function easterDay(year: number): number {
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const g = Math.floor((8 * b + 13) / 25);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31);
  const day = ((h + l - 7 * m + 114) % 31) + 1;
  return dayNumber(year, month, day);
}

/** Islamitische feestdagen via de Umm al-Qura-kalender van de browser. */
function islamicHoliday(year: number, month: number, day: number): HolidayId | null {
  try {
    const fmt = new Intl.DateTimeFormat("en-u-ca-islamic-umalqura-nu-latn", {
      month: "numeric",
      day: "numeric",
      timeZone: "UTC",
    });
    if (fmt.resolvedOptions().calendar !== "islamic-umalqura") return null;
    const parts = fmt.formatToParts(new Date(Date.UTC(year, month - 1, day, 12)));
    const m = Number(parts.find((p) => p.type === "month")?.value);
    const d = Number(parts.find((p) => p.type === "day")?.value);
    if (m === 1 && d <= 2) return "islamicnewyear";
    if (m === 3 && (d === 11 || d === 12)) return "mawlid";
    if (m === 10 && d <= 3) return "eidfitr";
  } catch {
    /* kalender niet ondersteund: geen pop-up */
  }
  return null;
}

/** Feestdag voor de lokale datum van de bezoeker, of null. Bij overlap wint de kortste feestdag. */
export function getActiveHoliday(now: Date): ActiveHoliday | null {
  const year = now.getFullYear();
  const month = now.getMonth() + 1;
  const day = now.getDate();
  const today = dayNumber(year, month, day);
  const md = month * 100 + day;
  const hit = (id: HolidayId, keyYear = year): ActiveHoliday => ({ id, key: `${id}-${keyYear}` });

  if (md === 106) return hit("epiphany");

  const easter = today - easterDay(year);
  if (easter >= -2 && easter <= 1) return hit("easter"); // Goede Vrijdag t/m tweede paasdag
  if (easter === 38 || easter === 39) return hit("ascension");
  if (easter >= 48 && easter <= 50) return hit("pentecost");

  for (const [id, date] of Object.entries(BUDDHIST_DATES[year] ?? {})) {
    const [m, d] = date.split("-").map(Number);
    if (Math.abs(today - dayNumber(year, m, d)) <= 1) return hit(id as HolidayId);
  }

  const islamic = islamicHoliday(year, month, day);
  if (islamic) return hit(islamic);

  if (md >= 412 && md <= 415) return hit("songkran");
  if (md >= 1025 && md <= 1031) return hit("halloween");
  if (md === 1101 || md === 1102) return hit("allsaints");
  if (md >= 1203 && md <= 1206) return hit("sinterklaas");
  if (md >= 1215 && md <= 1226) return hit("christmas");
  if (md >= 1227) return hit("newyear", year + 1);
  if (md <= 108) return hit("newyear");
  return null;
}
