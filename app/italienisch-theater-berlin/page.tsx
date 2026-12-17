import type { Metadata } from "next";
import Image from "next/image";
import { Container } from "@/components/Container";
import { MetaBand } from "@/components/MetaBand";
import { SectionHeading } from "@/components/SectionHeading";
import { Button } from "@/components/Button";
import { EventiList } from "@/components/EventiList";
import { getLezioni } from "@/lib/eventi";
import { site } from "@/lib/site";

/** Pagina in tedesco per chi vuole praticare l'italiano facendo teatro. */

const title = "Italienisch sprechen beim Improtheater in Berlin";
const description =
  "Italienisch sprechen und dabei Theater spielen: Improtheater auf Italienisch in Berlin, montags und samstags. Probestunde für 20 €, ohne Anmeldung zum Kurs.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/italienisch-theater-berlin" },
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "de_DE",
    url: "/italienisch-theater-berlin",
    title,
    description,
    images: [
      {
        url: "/og/italienisch.jpg",
        width: 1200,
        height: 675,
        alt: "Italienisch sprechen beim Improtheater in Berlin",
      },
    ],
  },
  twitter: { card: "summary_large_image", images: ["/og/italienisch.jpg"] },
};

export const revalidate = 3600;

const domande = [
  {
    d: "Wie gut muss mein Italienisch sein?",
    r: "Wir empfehlen ungefähr B1: Du verstehst einfache Gespräche und kannst spontan antworten. Fehler sind völlig okay. Du bist noch bei A2? Komm zu einer Probestunde und finde heraus, ob es für dich passt.",
  },
  {
    d: "Ist das ein Sprachkurs?",
    r: "Nein. Es gibt keine Grammatik und keine Hausaufgaben. Wir spielen Theater, und zwar auf Italienisch. Das Sprechen kommt dabei von selbst.",
  },
  {
    d: "Brauche ich Theatererfahrung?",
    r: "Nein. Du musst nicht schauspielern können und keinen Text auswendig lernen. Beim Improtheater entsteht alles im Moment.",
  },
  {
    d: "Muss ich mich für einen Kurs anmelden?",
    r: "Nein. Du kannst eine einzelne Stunde für 20 € online buchen und danach in Ruhe entscheiden.",
  },
];

export default async function ItalienischTheaterPage() {
  const lezioni = (await getLezioni()).filter((e) => !e.lingua);

  return (
    <div lang="de">
      <Container className="grid items-center gap-10 py-14 lg:grid-cols-[1.1fr_0.9fr] lg:py-16">
        <div>
          <p className="kicker mb-6 text-blu">Improtheater · Berlin · auf Italienisch</p>
          <h1 className="text-[clamp(2.6rem,7vw,5rem)]">
            Italienisch
            <br />
            <span className="text-blu">sprechen</span>
            <br />
            beim Impro&shy;theater
          </h1>
          <p className="mt-7 max-w-lg text-lg">
            Du lernst Italienisch, aber dir fehlt die Gelegenheit zum Sprechen? Bei uns
            spielst du Theater mit Leuten, die in Berlin leben und Italienisch sprechen.
          </p>
          <p className="mt-4 max-w-lg text-lg">
            Du brauchst keine Theatererfahrung, und Italienisch muss nicht deine Muttersprache
            sein. Komm einfach zu einer Probestunde für 20 €.
          </p>
          <div className="mt-8 flex flex-wrap gap-3.5">
            <Button href="#termine" variant="blu">
              Termin aussuchen
            </Button>
            <Button href={site.contact.whatsappUrl} external variant="ghost">
              Schreib uns auf WhatsApp
            </Button>
          </div>
        </div>
        <div className="mx-auto w-full max-w-[340px] lg:max-w-[400px]">
          <Image
            src="/collage/collage-porta.webp"
            alt="Collage: angelehnte Tür vor einem blauen Bogen"
            width={643}
            height={991}
            priority
            className="w-full rotate-[1.5deg]"
          />
        </div>
      </Container>

      <MetaBand color="blu">
        Montag und Samstag · auf Italienisch · keine Erfahrung nötig
      </MetaBand>

      <Container className="py-16">
        <SectionHeading color="blu" kicker="Konversation mal anders">
          So läuft eine Stunde ab
        </SectionHeading>
        <div className="max-w-2xl text-lg">
          <p>
            Wir fangen mit einfachen Spielen in der Gruppe an. Nach ein paar Minuten lachst du
            mit Leuten, die du vorher noch nicht kanntest.
          </p>
          <p className="mt-4">
            Dann erfinden wir gemeinsam Szenen und Geschichten, ohne zu wissen, wie sie
            ausgehen. Du hörst zu, reagierst und sprichst, ohne dir jeden Satz vorher
            zurechtzulegen.
          </p>
          <p className="mt-4">
            Fehlt dir ein Wort, hilfst du dir mit Händen und Füßen. Und wenn etwas
            schiefgeht, ist das meistens der lustigste Teil.
          </p>
        </div>
      </Container>

      <section id="termine" className="border-y-2 border-ink bg-paper-2 py-14">
        <Container className="grid gap-10 md:grid-cols-[0.8fr_1.2fr] md:items-center">
          <div>
            <p className="kicker mb-4 text-blu">Komm vorbei</p>
            <h2 className="text-[clamp(2rem,5vw,2.75rem)]">Nächste Termine</h2>
          </div>
          <EventiList
            eventi={lezioni}
            locale="de"
            emptyLabel="Gerade stehen keine Termine im Kalender. Schreib uns auf WhatsApp, dann sagen wir dir, wann die nächste Stunde ist."
          />
        </Container>
      </section>

      <Container className="py-16">
        <SectionHeading color="blu" kicker="Gut zu wissen">
          Häufige Fragen
        </SectionHeading>
        <div className="grid gap-x-12 gap-y-8 md:grid-cols-2">
          {domande.map((q) => (
            <div key={q.d} className="border-l-2 border-blu pl-5">
              <h3 className="text-xl">{q.d}</h3>
              <p className="mt-2">{q.r}</p>
            </div>
          ))}
        </div>
      </Container>

      <Container className="grid gap-12 pb-16 md:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p className="kicker mb-4 text-blu">Wann und wo</p>
          <h2 className="text-[clamp(2rem,5vw,2.75rem)]">
            Montag
            <br />
            und Samstag
          </h2>
        </div>
        <dl className="border-t-2 border-ink">
          {[
            {
              t: "Montag",
              d: `19:30 – 22:00 Uhr · ${site.venues.corsiLun.name} · ${site.venues.corsiLun.address}`,
            },
            {
              t: "Samstag",
              d: `14:00 – 17:00 Uhr · ${site.venues.corsiSab.name} · ${site.venues.corsiSab.address}`,
            },
            { t: "Sprache", d: "Italienisch" },
            { t: "Preis", d: "20 € für eine einzelne Stunde" },
          ].map((r) => (
            <div
              key={r.t}
              className="grid gap-1 border-b-2 border-ink py-4 sm:grid-cols-[210px_1fr] sm:gap-5"
            >
              <dt className="font-display font-semibold uppercase tracking-[0.08em]">{r.t}</dt>
              <dd>{r.d}</dd>
            </div>
          ))}
        </dl>
      </Container>

      <Container className="pb-16 text-center">
        <h2 className="text-[clamp(1.6rem,4vw,2.25rem)]">
          Probier es
          <br />
          einfach einmal aus.
        </h2>
        <div className="mt-6 flex flex-wrap justify-center gap-3.5">
          <Button href="#termine" variant="blu">
            Termin aussuchen
          </Button>
          <Button href={site.contact.whatsappUrl} external variant="ghost">
            Schreib uns auf WhatsApp
          </Button>
        </div>
      </Container>
    </div>
  );
}
