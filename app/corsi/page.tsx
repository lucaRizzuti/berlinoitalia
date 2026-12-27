import type { Metadata } from "next";
import Image from "next/image";
import { Container } from "@/components/Container";
import { MetaBand } from "@/components/MetaBand";
import { SectionHeading } from "@/components/SectionHeading";
import { Button } from "@/components/Button";
import { EventiList } from "@/components/EventiList";
import { JsonLd } from "@/components/JsonLd";
import { getLezioni } from "@/lib/eventi";
import { courseLd, eventLd } from "@/lib/jsonld";
import { site } from "@/lib/site";

const title = "Corsi di improvvisazione teatrale a Berlino, in italiano";
const description =
  "Corsi di improvvisazione teatrale in italiano a Berlino, ogni lunedì e sabato. Non serve esperienza: vieni a provare.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/corsi" },
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: site.locale,
    url: "/corsi",
    title,
    description,
    images: [
      {
        url: "/og/corsi.jpg",
        width: 1200,
        height: 630,
        alt: "Corsi di improvvisazione in italiano a Berlino",
      },
    ],
  },
  twitter: { card: "summary_large_image", images: ["/og/corsi.jpg"] },
};

export const revalidate = 3600;

/** Corsi del semestre gennaio-giugno 2027. */
const corsi = [
  {
    livello: "Base",
    testo: "Per chi comincia. Non serve nessuna esperienza.",
    quando: "Lunedì 19:30 – 22:00, dal 4 gennaio",
    dove: `${site.venues.corsiLun.name}, ${site.venues.corsiLun.address}`,
  },
  {
    livello: "Intermedio",
    testo:
      "Se hai un po' di esperienza di teatro, puoi provare da qui. Si lavora su personaggio, relazioni ed emozioni.",
    quando: "Martedì 19:30 – 22:00, dal 5 gennaio",
    dove: "Franz-Mehring-Platz 1, 10243 Berlin",
  },
  {
    livello: "Avanzato",
    testo:
      "Per chi ha già esperienza di improvvisazione. Long form narrativa e format originali.",
    quando: "Mercoledì 19:00 – 21:30, dal 6 gennaio",
    dove: "Boxhagener Straße 18",
  },
  {
    livello: "Allenamento",
    testo:
      "Il sabato pomeriggio per tenersi in esercizio.",
    quando: "Sabato 14:00 – 17:00",
    dove: `${site.venues.corsiSab.name}, ${site.venues.corsiSab.address}`,
  },
];

export default async function CorsiPage() {
  const lezioni = await getLezioni();

  return (
    <>
      <JsonLd data={courseLd} />
      {lezioni.length > 0 && <JsonLd data={lezioni.map(eventLd)} />}
      {/* HERO */}
      <Container className="grid items-center gap-10 py-14 lg:grid-cols-[1.1fr_0.9fr] lg:py-16">
        <div>
          <p className="kicker mb-6 text-blu">Corsi · Berlino · in italiano</p>
          <h1 className="text-[clamp(3rem,8vw,5.5rem)]">
            Prova
            <br />
            una <span className="text-blu">lezione</span>
          </h1>
          <p className="mt-7 max-w-lg text-lg">
            Vieni a provare: si prenota online e non ti impegna a continuare.
          </p>
          <p className="mt-4 max-w-lg text-lg">
            Non devi saper recitare e non devi essere madrelingua: basta parlare italiano e
            avere voglia di giocare. Ci vediamo il lunedì sera o il sabato pomeriggio.
          </p>
          <div className="mt-8 flex flex-wrap gap-3.5">
            <Button href="#prossime-lezioni" variant="blu">
              Scegli una data
            </Button>
            <Button href="#corsi-gennaio" variant="ghost">
              Corsi da gennaio
            </Button>
            <Button href={site.contact.whatsappUrl} external variant="ghost">
              Scrivici su WhatsApp
            </Button>
          </div>
        </div>
        <div className="mx-auto w-full max-w-[340px] lg:max-w-[400px]">
          <Image
            src="/collage/collage-porta.webp"
            alt="Collage: porta socchiusa davanti a un arco blu"
            width={643}
            height={991}
            priority
            className="w-full rotate-[1.5deg]"
          />
        </div>
      </Container>

      <MetaBand color="blu">
        Lunedì e sabato · in italiano · nessuna esperienza richiesta
      </MetaBand>

      {/* CORSI DA GENNAIO */}
      <section id="corsi-gennaio">
        <Container className="py-16">
          <SectionHeading color="blu" kicker="Se vuoi continuare">
            I corsi da gennaio
          </SectionHeading>
          <p className="max-w-2xl text-lg">
            Da gennaio a giugno puoi anche iscriverti a un corso: un incontro a settimana, con un
            gruppo che resta il più possibile lo stesso e cresce insieme.
          </p>
          <dl className="mt-8 border-t-2 border-ink">
            {corsi.map((corso) => (
              <div
                key={corso.livello}
                className="grid gap-1 border-b-2 border-ink py-5 sm:grid-cols-[210px_1fr] sm:gap-5"
              >
                <dt className="font-display font-semibold uppercase tracking-[0.08em]">
                  {corso.livello}
                </dt>
                <dd>
                  <p className="max-w-2xl">{corso.testo}</p>
                  <p className="mt-2 text-sm">
                    {corso.quando} · {corso.dove}
                  </p>
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-6 max-w-2xl">
            Per intermedio e avanzato i posti sono su conferma. Scrivici per sapere tutto il resto.
          </p>
          <div className="mt-6">
            <Button href={site.contact.whatsappUrl} external variant="blu">
              Scrivici su WhatsApp
            </Button>
          </div>
        </Container>
      </section>

      {/* PROSSIME LEZIONI */}
      <section id="prossime-lezioni" className="border-y-2 border-ink bg-paper-2 py-14">
        <Container className="grid gap-10 md:grid-cols-[0.8fr_1.2fr] md:items-center">
          <div>
            <p className="kicker mb-4 text-blu">Vieni a provare</p>
            <h2 className="text-[clamp(2rem,5vw,2.75rem)]">
              Prossime lezioni
            </h2>
          </div>
          <EventiList
            eventi={lezioni}
            emptyLabel="Nessuna data in calendario in questo momento. Scrivici su WhatsApp per sapere quando è la prossima lezione."
          />
        </Container>
      </section>

      {/* COM'È UNA LEZIONE */}
      <Container className="py-16">
        <SectionHeading color="blu" kicker="Se non l'hai mai fatto">
          Com&apos;è una lezione
        </SectionHeading>
        <div className="max-w-2xl text-lg">
          <p>Entri. Nessuno ti chiede niente.</p>
          <p className="mt-4">
            Dopo pochi minuti stai ridendo insieme a persone che poco prima erano sconosciute.
          </p>
          <p className="mt-4">
            Poi si gioca: si inventano scene e storie sul momento, insieme, senza sapere come
            andranno a finire. E quando qualcosa va storto, di solito è la parte più
            divertente.
          </p>
        </div>

        <div className="mt-10 border-l-2 border-blu bg-paper-2 p-6">
          <h3 className="text-2xl">Cosa si impara</h3>
          <p className="mt-3 max-w-2xl">
            Tante cose, e non le stesse per tutti. C&apos;è chi impara ad ascoltare, chi a
            buttarsi, chi a smettere di tenere tutto sotto controllo. Ognuno ha le sue lacune e
            qui, quasi senza accorgersene, comincia a colmarle.
          </p>
          <p className="mt-3 max-w-2xl">Ma soprattutto si ride.</p>
        </div>
      </Container>

      {/* ORARI E SEDI */}
      <Container className="grid gap-12 pb-16 md:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p className="kicker mb-4 text-blu">Quando e dove</p>
          <h2 className="text-[clamp(2rem,5vw,2.75rem)]">
            Lunedì
            <br />e sabato
          </h2>
        </div>
        <dl className="border-t-2 border-ink">
          <div className="grid gap-1 border-b-2 border-ink py-4 sm:grid-cols-[210px_1fr] sm:gap-5">
            <dt className="font-display font-semibold uppercase tracking-[0.08em]">
              Lunedì
            </dt>
            <dd>
              19:30 – 22:00 · {site.venues.corsiLun.name} · {site.venues.corsiLun.address}
            </dd>
          </div>
          <div className="grid gap-1 border-b-2 border-ink py-4 sm:grid-cols-[210px_1fr] sm:gap-5">
            <dt className="font-display font-semibold uppercase tracking-[0.08em]">Sabato</dt>
            <dd>
              14:00 – 17:00 · {site.venues.corsiSab.name} · {site.venues.corsiSab.address}
            </dd>
          </div>
          <div className="grid gap-1 border-b-2 border-ink py-4 sm:grid-cols-[210px_1fr] sm:gap-5">
            <dt className="font-display font-semibold uppercase tracking-[0.08em]">Lingua</dt>
            <dd>Italiano</dd>
          </div>
        </dl>
      </Container>

      {/* CTA */}
      <Container className="py-16 text-center">
        <h2 className="text-[clamp(1.6rem,4vw,2.25rem)]">
          Il modo migliore per capire
          <br />è venire una volta.
        </h2>
        <div className="mt-6 flex flex-wrap justify-center gap-3.5">
          <Button href="#prossime-lezioni" variant="blu">
            Scegli una data
          </Button>
          <Button href={site.contact.whatsappUrl} external variant="ghost">
            Scrivici su WhatsApp
          </Button>
        </div>
      </Container>
    </>
  );
}
