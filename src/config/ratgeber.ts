/**
 * Ratgeber: Themen und Artikel.
 * Artikel liegen als Markdown in src/ratgeber/<slug>.md und erscheinen unter /ratgeber/<slug>/.
 * Neues Thema: hier in `themen` ergänzen. Themen ohne Artikel stehen auf der Übersicht als „Artikel in Vorbereitung“,
 * ohne Link und ohne eigene Seite; mit Artikeln führen sie auf /ratgeber/thema/<id>/.
 * Bilder: Aquarellmotive aus Christines Bestand (Game/Stil_Design_Bilder_Motive, Rechte bei Christine, bestätigt 16.11.2026).
 * Neuer Artikel: Aufmacher in src/assets/ratgeber/ ablegen und unten in `aufmacher` eintragen.
 * Für Pinterest kann ein Artikel im Frontmatter unter `pin` einen eigenen Pin-Titel, eine Pin-Beschreibung und ein
 * Pin-Bild (Datei in src/assets/ratgeber/pins/) bekommen; der Feed /rss.xml nimmt sie statt Titel, Beschreibung und Aufmacher.
 */
import type { ImageMetadata } from 'astro';
import type { VorlageId } from './site';
// Rubrikbilder als Fotos (Unsplash, Variante A, Christine, 05.12.2026)
import fotoJahresrueckblick from '../assets/ratgeber/thema-jahresrueckblick-foto.jpg';
import bildOrientierung from '../assets/ratgeber/thema-orientierung-foto.jpg';
// Rubrik Dranbleiben: Unsplash Nr. 59 (Christine, 07.12.2026)
import bildDranbleiben from '../assets/ratgeber/thema-dranbleiben.jpg';
import aufmacherJahresrueckblick from '../assets/ratgeber/aufmacher-jahresrueckblick.jpg';
// Aufmacher Vergleich: Unsplash Nr. 103, Schrift auf Notizbuch und Laptop retuschiert (Christine, 07.12.2026)
import aufmacherVergleich from '../assets/ratgeber/aufmacher-vergleich.jpg';
import aufmacherLebensrad from '../assets/ratgeber/aufmacher-lebensrad.jpg';
import aufmacherNeujahrsvorsaetze from '../assets/ratgeber/aufmacher-neujahrsvorsaetze.jpg';
// Aufmacher Wer will ich sein: Unsplash Nr. 89 (Spiegel mit Trockenblumen), Christine, 08.12.2026
import aufmacherWerWillIchSein from '../assets/ratgeber/aufmacher-wer-will-ich-sein.jpg';

export const themen = [
  {
    id: 'jahresrueckblick',
    label: 'Jahresrückblick und Neuanfang',
    beschreibung: 'Wenn du dein Jahr abschließen und mit einem klaren Bild ins nächste gehen willst.',
    bild: fotoJahresrueckblick,
    bildAlt: 'Getrocknete Gräser und Eukalyptus in einem offenen Briefumschlag aus Packpapier',
  },
  {
    id: 'orientierung',
    label: 'Orientierung und Lebensziele',
    beschreibung: 'Wenn dein Leben funktioniert, sich aber nicht mehr ganz nach deinem eigenen anfühlt.',
    bild: bildOrientierung,
    bildAlt: 'Gewundene Straße durch hügelige Felder im Abendlicht',
  },
  {
    id: 'dranbleiben',
    label: 'Dranbleiben und Gewohnheiten',
    beschreibung: 'Wenn deine Vorhaben im Alltag immer wieder versanden.',
    bild: bildDranbleiben,
    bildAlt: 'Zwei Hände formen auf einer bemehlten Arbeitsfläche einen Brotteig',
  },
] as const;

/** Aufmacherbild je Artikel (Hochformat), Schlüssel = Dateiname des Artikels */
export const aufmacher: Record<string, { bild: ImageMetadata; alt: string }> = {
  'jahresrueckblick-fragen': {
    bild: aufmacherJahresrueckblick,
    alt: 'Aquarell eines Arbeitszimmers im Abendlicht mit Schreibtisch, Stuhl und offenem Fenster',
  },
  // Die Vorlage selbst statt des Themenbilds (Christine, 25.11.2026): Seite 2 mit Beispielwerten, Zitronenzweig aus dem Journal
  lebensrad: {
    bild: aufmacherLebensrad,
    alt: 'Lebensrad-Vorlage mit neun Bereichen, als Beispiel ausgefüllt, mit einem Zitronenzweig am Rand',
  },
  // Die Journalseite mit der Who-to-be-Liste statt des Themenbilds, wie beim Lebensrad (07.12.2026);
  // erste Zeile mit einem Satz aus Christines eigener Liste im Artikel, Zitronenzweig aus dem Journal
  neujahrsvorsaetze: {
    bild: aufmacherNeujahrsvorsaetze,
    alt: 'Journalseite „Deine Who-to-be-Liste“ mit Satzanfängen, in der ersten Zeile ergänzt: Ich bin jemand, der Fremde mit einem Lächeln begrüßt',
  },
  'wer-will-ich-sein': {
    bild: aufmacherWerWillIchSein,
    alt: 'Goldgerahmter Spiegel an einer hellen Wand, darin spiegelt sich ein Strauß aus Trockenblumen und Gräsern',
  },
  'selbstcoaching-vergleich': {
    bild: aufmacherVergleich,
    alt: 'Aufgeklappter Laptop und ein rosafarbenes Notizbuch mit Stift auf einem runden weißen Tisch, daneben Pampasgras und eine Tasse',
  },
};

export type ThemaId = (typeof themen)[number]['id'];

export interface Artikel {
  slug: string;
  titel: string;
  /** Kurzer Titel für Karten und Brotkrumen */
  kurztitel: string;
  /**
   * Optional: Titel im Browser-Tab und in Suchergebnissen, 16 bis 46 Zeichen (danach hängt das Layout „ · Life&Lemons“ an).
   * Ohne Angabe gilt `titel`, wenn er passt, sonst `kurztitel`.
   */
  seitentitel?: string;
  beschreibung: string;
  thema: ThemaId;
  /** Hauptsuchbegriff, nur zur Orientierung beim Schreiben */
  hauptbegriff: string;
  veroeffentlicht: string;
  aktualisiert?: string;
  lesezeit: number;
  kurz: string[];
  faq?: { frage: string; antwort: string }[];
  /**
   * Quellenliste am Ende des Artikels (Ratgeber-Leitfaden, 25.11.2026: Zahlen nur mit Studie, am Ende eine Quellenliste).
   * `titel` ist die vollständige Angabe (Autorinnen, Jahr, Titel, Zeitschrift), `url` der frei zugängliche Text, falls vorhanden.
   */
  quellen?: { titel: string; url?: string }[];
  /** Artikel aus anderen Themen, die unter „Weiterlesen“ zuerst erscheinen (Dateinamen ohne .md) */
  verwandt?: string[];
  /** true: Vergleichstabelle der Formate vor dem Text (Komponente FormateVergleich) */
  vergleich?: boolean;
  /** Eigene Überschrift und eigener Text der Journal-Karte, sonst der Text für den Jahresrückblick */
  journalKarte?: { titel: string; text: string };
  /** Freie Vorlage zum Download nach „Kurz gesagt“; `datei` ist ein Schlüssel aus `vorlagen` in site.ts */
  vorlage?: { datei: VorlageId; titel: string; text: string };
  /**
   * Nur für den Pin, den Pinterest aus dem Feed /rss.xml macht (Festlegung 08.12.2026, Umbau 15.12.2026, Christine).
   * `titel`: beginnt mit dem Suchbegriff, höchstens 100 Zeichen (Content-Leitfaden).
   * `beschreibung`: höchstens 800 Zeichen.
   * `bild`: Dateiname eines Pin-Bilds im Format 2:3 (1000 × 1500) in src/assets/ratgeber/pins/; `bildAlt` gibt den Text auf dem Bild wieder.
   * Fehlt eine Angabe, nimmt der Feed Artikeltitel, Beschreibung und Aufmacherbild.
   * Pinterest macht aus jedem Artikel nur einmal einen Pin: Spätere Änderungen erreichen einen schon erstellten Pin nicht.
   */
  pin?: { titel?: string; beschreibung?: string; bild?: string; bildAlt?: string };
}

type Modul = { frontmatter: Omit<Artikel, 'slug'>; Content: unknown; getHeadings: () => { depth: number; slug: string; text: string }[] };

const module = import.meta.glob<Modul>('../ratgeber/*.md', { eager: true });

export const artikelModule = Object.entries(module).map(([datei, modul]) => ({
  slug: datei.split('/').pop()!.replace(/\.md$/, ''),
  modul,
}));

export const artikel: Artikel[] = artikelModule
  .map(({ slug, modul }) => ({ slug, ...modul.frontmatter }))
  .sort((a, b) => (b.veroeffentlicht > a.veroeffentlicht ? 1 : -1));

export const artikelPfad = (slug: string) => `/ratgeber/${slug}/`;

const pinBildModule = import.meta.glob<{ default: ImageMetadata }>('../assets/ratgeber/pins/*.{jpg,png}', { eager: true });

/** Pin-Bild zu einem Dateinamen aus `pin.bild`; ein Tippfehler im Dateinamen bricht den Build ab */
export const pinBild = (datei: string) => {
  const modul = pinBildModule[`../assets/ratgeber/pins/${datei}`];
  if (!modul) throw new Error(`Pin-Bild nicht gefunden: src/assets/ratgeber/pins/${datei}`);
  return modul.default;
};

/**
 * Übersicht einer Rubrik unter /ratgeber/thema/<id>/ (seit 27.11.2026, Christine: Rubriken und „N Artikel“ führen auf eine Übersicht).
 * Eigener Ordner `thema`, damit eine Rubrik nie mit einem Artikel gleichen Namens zusammenstößt.
 */
export const themaPfad = (id: ThemaId) => `/ratgeber/thema/${id}/`;

/** Artikel einer Rubrik, neueste zuerst */
export const artikelImThema = (id: ThemaId) => artikel.filter((a) => a.thema === id);

/** Rubriken mit mindestens einem Artikel; nur sie haben eine eigene Übersicht und einen Link */
export const themenMitArtikeln = themen.filter((t) => artikelImThema(t.id).length > 0);

if (artikel.some((a) => a.slug === 'thema')) {
  throw new Error('[Ratgeber] Ein Artikel darf nicht „thema“ heißen: Unter /ratgeber/thema/ liegen die Rubriken.');
}

/**
 * Bis zu drei Artikel für „Weiterlesen“: zuerst die unter `verwandt` genannten, dann weitere aus demselben Thema.
 * Ein Name unter `verwandt` ohne passenden Artikel bricht den Build ab, damit kein toter Verweis online geht.
 */
export function weiterlesenFuer(a: Artikel, anzahl = 3): Artikel[] {
  const genannt = (a.verwandt ?? []).map((slug) => {
    const treffer = artikel.find((x) => x.slug === slug);
    if (!treffer) throw new Error(`[Ratgeber] „${a.slug}“ nennt unter verwandt den Artikel „${slug}“, den es nicht gibt.`);
    return treffer;
  });
  const gleichesThema = artikel.filter((x) => x.thema === a.thema);
  const liste = [...genannt, ...gleichesThema].filter((x, i, alle) => x.slug !== a.slug && alle.findIndex((y) => y.slug === x.slug) === i);
  return liste.slice(0, anzahl);
}

/** Link zum Journal aus einem Artikel: Die Kampagnenangabe landet im Brevo-Feld QUELLE als „ratgeber/<slug>“ (JournalFormular). */
export const journalLinkAus = (slug: string, journalPfad: string) =>
  `${journalPfad}?utm_source=ratgeber&utm_medium=website&utm_campaign=${encodeURIComponent(slug)}`;

/** Erlaubte Länge des eigenen Teils im Seitentitel (Audit geo-audit c_title): gerendert mit „ · Life&Lemons“ 30 bis 60 Zeichen */
export const SEITENTITEL = { min: 16, max: 46 } as const;

const passt = (t?: string) => !!t && t.length >= SEITENTITEL.min && t.length <= SEITENTITEL.max;

/** Seitentitel eines Artikels: `seitentitel`, sonst `titel`, sonst `kurztitel`. Passt keiner, Warnung im Build statt stillem Kürzen. */
export function seitentitelVon(a: Artikel): string {
  const wahl = [a.seitentitel, a.titel, a.kurztitel].find(passt);
  if (!wahl) {
    console.warn(`\n[Ratgeber] Kein Seitentitel mit ${SEITENTITEL.min} bis ${SEITENTITEL.max} Zeichen für „${a.slug}“. Bitte \`seitentitel\` im Frontmatter setzen.`);
    return a.seitentitel ?? a.kurztitel;
  }
  return wahl;
}
