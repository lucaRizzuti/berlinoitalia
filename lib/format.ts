const TZ = "Europe/Berlin";

export type Locale = "it" | "de";

const perLingua = (tag: string) => ({
  dow: new Intl.DateTimeFormat(tag, { weekday: "short", timeZone: TZ }),
  mon: new Intl.DateTimeFormat(tag, { month: "short", timeZone: TZ }),
});
const lunga = (tag: string) =>
  new Intl.DateTimeFormat(tag, {
    weekday: "long",
    day: "numeric",
    month: "long",
    timeZone: TZ,
  });
const dateLunghe = { it: lunga("it-IT"), de: lunga("de-DE") };
const formati = { it: perLingua("it-IT"), de: perLingua("de-DE") };
const day = new Intl.DateTimeFormat("it-IT", { day: "2-digit", timeZone: TZ });
const time = new Intl.DateTimeFormat("it-IT", {
  hour: "2-digit",
  minute: "2-digit",
  timeZone: TZ,
});

/** { dow: "dom", day: "28", mon: "set" }, tutto minuscolo senza punto. */
export function dateParts(d: Date, locale: Locale = "it") {
  const { dow, mon } = formati[locale];
  return {
    dow: dow.format(d).replace(".", ""),
    day: day.format(d),
    mon: mon.format(d).replace(".", ""),
  };
}

/** "lunedì 4 gennaio" */
export const formatDateLong = (d: Date, locale: Locale = "it") =>
  dateLunghe[locale].format(d);

export const formatTime = (d: Date) => time.format(d);
