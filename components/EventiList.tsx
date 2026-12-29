import { Button } from "./Button";
import type { Evento } from "@/lib/eventi";
import { dateParts, formatDateLong, formatTime, type Locale } from "@/lib/format";
import { whatsappLink } from "@/lib/site";

const etichette = {
  it: { lezione: "Prenota", spettacolo: "Biglietti" },
  de: { lezione: "Buchen", spettacolo: "Tickets" },
};

/** Le lezioni si possono prenotare anche su WhatsApp, con il messaggio già scritto. */
const whatsapp = {
  it: {
    label: "Prenota su WhatsApp",
    testo: (e: Evento) =>
      `Ciao, vorrei partecipare a: ${e.title}, ${formatDateLong(e.start)}, ore ${formatTime(e.start)}`,
  },
  de: {
    label: "Per WhatsApp buchen",
    testo: (e: Evento) =>
      `Hallo, ich möchte gern teilnehmen: ${e.title}, ${formatDateLong(e.start, "de")}, ${formatTime(e.start)} Uhr`,
  },
};

function Row({ e, dark, locale }: { e: Evento; dark: boolean; locale: Locale }) {
  const d = dateParts(e.start, locale);
  // Le lezioni hanno due pulsanti: vanno a lato solo se la colonna è abbastanza larga.
  const lezione = e.tipo === "lezione";
  const sub = [formatTime(e.start), e.location].filter(Boolean).join(" · ");
  return (
    <div
      className={`grid grid-cols-[68px_1fr] items-center gap-5 py-4 ${
        lezione ? "@xl:grid-cols-[92px_1fr_auto]" : "sm:grid-cols-[92px_1fr_auto]"
      } ${
        dark ? "border-b border-paper/20" : "border-b border-ink/20"
      } last:border-b-0`}
    >
      <div className="font-display font-semibold uppercase leading-none">
        <span className="text-sm">{d.dow}</span>
        <span className="block text-[30px] sm:text-[34px]">{d.day}</span>
        <span className="text-sm">{d.mon}</span>
      </div>
      <div>
        <div className="font-display text-lg font-semibold uppercase leading-tight sm:text-xl">
          {e.title}
          {e.lingua && (
            <span
              className={`ml-2 inline-block border-[1.5px] px-1.5 pb-[2px] pt-[3px] align-middle text-[10.5px] font-medium tracking-[0.12em] ${
                dark ? "border-paper" : "border-ink"
              }`}
            >
              {e.lingua}
            </span>
          )}
        </div>
        {sub && (
          <div className={`text-[13px] ${dark ? "text-paper/65" : "text-ink/65"}`}>{sub}</div>
        )}
      </div>
      <div
        className={`col-span-2 ${
          lezione
            ? "flex flex-wrap gap-2.5 @xl:col-span-1 @xl:flex-col @xl:justify-self-end"
            : "sm:col-span-1 sm:justify-self-end"
        }`}
      >
        {e.url ? (
          <Button href={e.url} external variant={dark ? "rosso" : "ink"} className="px-4 py-2.5 text-[13px]">
            {etichette[locale][e.tipo]}
          </Button>
        ) : null}
        {lezione && (
          <Button
            href={whatsappLink(whatsapp[locale].testo(e))}
            external
            variant="ghost"
            className="whitespace-nowrap px-4 py-2.5 text-[13px]"
          >
            {whatsapp[locale].label}
          </Button>
        )}
      </div>
    </div>
  );
}

export function EventiList({
  eventi,
  dark = false,
  locale = "it",
  emptyLabel = "Nessuna data in programma al momento. Torna presto, o scrivici.",
}: {
  eventi: Evento[];
  dark?: boolean;
  locale?: Locale;
  emptyLabel?: string;
}) {
  if (eventi.length === 0) {
    return (
      <p
        className={`border-2 border-dashed p-6 font-display text-sm uppercase tracking-[0.1em] ${
          dark ? "border-paper/30 text-paper/80" : "border-ink/30 text-ink/70"
        }`}
      >
        {emptyLabel}
      </p>
    );
  }

  return (
    <div className="@container">
      {eventi.map((e) => (
        <Row key={e.id} e={e} dark={dark} locale={locale} />
      ))}
    </div>
  );
}
