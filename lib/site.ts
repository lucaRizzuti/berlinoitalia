/**
 * Configurazione centrale del sito.
 */

export const site = {
  name: "Berlino Italia Improv",
  url: "https://www.berlinoitalia.com",
  description:
    "Corsi e spettacoli di improvvisazione teatrale in italiano a Berlino. Non devi saper recitare: puoi cominciare da zero.",
  locale: "it_IT",
  payoff: "Improvvisazione · Teatro · Gioco · Ascolto · Presenza",

  contact: {
    email: "berlinoitaliaimprov@gmail.com",
    whatsapp: "+49 163 9192451",
    whatsappUrl:
      "https://wa.me/491639192451?text=Ciao%2C%20vorrei%20ricevere%20informazioni",
  },

  social: {
    instagram: "https://www.instagram.com/berlinoitalia",
    facebook: "https://www.facebook.com/berlino.italia",
    youtube: "https://www.youtube.com/@berlinoitalia",
    meetup: "https://www.meetup.com/berlino-italia-improv/",
  },

  /** Modulo iscrizione newsletter ospitato su Brevo (sibforms). */
  newsletterUrl:
    "https://02687b9c.sibforms.com/serve/MUIFAAhV0wtuvDMkmpN-C76LM3on07c-jvz780iiyotdFkpj-cik33b90-WEVckb9QXleSzFEqFUlhKm7Y6S7j5FYnL3ob3khgWOTs1SeihYaLGEFMsXbdjEFnEum1Q7bmBVWt7C1PMgwhMVSZBY0UZvzxNQd_5BqnTCwGhuCc-ObJmzliFsSZyiwxZuMh7cEffiMWmAx5GugNzlSg==",

  venues: {
    acud: {
      name: "Teatro Acud",
      address: "Veteranenstraße 21, 10119 Berlin",
    },
    corsiLun: {
      name: "HOTEL CONTINENTAL Art Space in Exile",
      address: "Elsenstraße 88, 12435 Berlin",
    },
    corsiSab: {
      name: "VikiHaus",
      address: "Wattstraße 5, 13355 Berlin",
    },
  },

  /** Organizzatore YesTicket (per l'integrazione eventi) */
  yesticket: {
    organizerId: 1033,
  },
} as const;

/** Link a WhatsApp con un messaggio già scritto. */
export const whatsappLink = (testo: string) =>
  `https://wa.me/${site.contact.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(testo)}`;

export type NavItem = { label: string; href: string; accent?: "rosso" | "blu" | "verde" };

export const nav: NavItem[] = [
  { label: "Chi siamo", href: "/chi-siamo" },
  { label: "Corsi", href: "/corsi", accent: "blu" },
  { label: "Spettacoli", href: "/spettacoli", accent: "rosso" },
  { label: "Babel", href: "/spettacoli/babel" },
  { label: "Eventi", href: "/eventi", accent: "verde" },
  { label: "Video", href: "/video", accent: "rosso" },
  { label: "Rodari", href: "/rodari" },
  { label: "Gutschein", href: "/gutschein" },
  { label: "Contatti", href: "/contatti" },
];
