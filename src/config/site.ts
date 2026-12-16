/**
 * Zentrale Angaben zur Website.
 * Navigation, Kontakt, Newsletter-Anbindung und Schalter für den Livegang stehen hier, nicht verteilt im Code.
 */

export const site = {
  name: 'Life&Lemons',
  /** Hauptadresse mit www (entschieden 19.10.2026); muss mit `site` in astro.config.mjs übereinstimmen */
  url: 'https://www.lifeandlemons.de',
  inhaberin: 'Christine Achmus',
  /**
   * Geschäftsbezeichnung für Impressum und Rechtstexte (entschieden 27.10.2026, Christine).
   * Ohne Handelsregistereintrag ist das keine Firma im Sinne des HGB; der vollständige Name der Inhaberin
   * muss deshalb zusätzlich genannt werden. Fachlich zu prüfen.
   */
  firmierung: 'Life&Lemons | Mentoring by Christine Achmus',
  /** Seit 21.11.2026 ohne „Mentorin für Lebensentwürfe“ (Entscheidung 8 im Startplan, Christine) */
  rolle: 'Gründerin von Life&Lemons',
  slogan: 'Sei, wer du werden willst.',
  kontaktEmail: 'christine@lifeandlemons.de',
  /** Telefon fürs Impressum, verlangt von Digistore24 für die Produktfreigabe (Christine, 18.11.2026) */
  telefon: { anzeige: '+49 177 4042351', wahl: '+491774042351' },
  /** Ladungsfähige Anschrift für Impressum, Datenschutz und später den Newsletter-Fuß (entschieden 19.10.2026: Privatadresse) */
  anschrift: { strasse: 'Hesemannstr. 13', plzOrt: '30655 Hannover' },
  /** Handle laut Workbook-Umschlag und Broschüre */
  instagram: { handle: '@christineachmus', url: 'https://www.instagram.com/christineachmus/' },
  /**
   * PLATZHALTER: LinkedIn-Profil (Audit heycatch, D3.3). Sobald eingetragen, erscheint es im Footer, auf „Über mich“
   * und in den strukturierten Daten. Leer lassen, solange es kein öffentliches Profil gibt.
   */
  linkedin: '',
  /**
   * PLATZHALTER: weitere öffentliche Profile, die Life&Lemons gehören (Audit geo-audit a_sameas, 19.11.2026).
   * Sie erscheinen als sameAs beim Unternehmen in den strukturierten Daten. Mindestens drei Profile zusammen mit
   * Instagram und LinkedIn sind das Ziel, z. B. Google-Unternehmensprofil, Pinterest, YouTube, ProvenExpert.
   * Nur Profile eintragen, die es wirklich gibt und die Christine selbst betreibt. Vollständige Adresse mit https://.
   */
  weitereProfile: [] as string[],
  /**
   * Ort für Suchmaschinen und strukturierte Daten. Öffentlich erscheint nur die Stadt, keine Straße
   * (Unternehmensprofil mit Einzugsgebiet, entschieden 30.10.2026).
   */
  ort: { stadt: 'Hannover', region: 'Niedersachsen', land: 'DE' },
  /**
   * Suchmaschinen dürfen die Seite aufnehmen (entschieden 30.10.2026, Christine), auch bevor alle
   * Digistore24-Produkte freigegeben sind. Mit false tragen alle Seiten wieder "noindex".
   * Impressum und Datenschutz sind weiterhin fachlich zu prüfen.
   */
  indexierbar: true,
} as const;

/**
 * Adressen, die nie in der Suche erscheinen sollen (Anfang des Pfads).
 * Gilt für das robots-Meta-Tag in Base.astro und für die Sitemap.
 */
/** /partner/: Infoseite für eingeladene Affiliates, nur über den Link aus der Einladung (freigegeben von Christine, 09.12.2026) */
/** /journal/ausfuellen/: das Journal zum Ausfüllen im Browser, nur über den Link in Journal-Mail 1 (neu 16.12.2026) */
export const ohneSuche = ['/danke/', '/404', '/partner/', '/journal/ausfuellen/'] as const;

export function inDerSuche(pfad: string): boolean {
  return !ohneSuche.some((anfang) => pfad.startsWith(anfang));
}

/** Feste Adressen der Seiten. Veröffentlichte URLs nicht ändern, sonst Weiterleitung in netlify.toml eintragen. */
export const seiten = {
  start: '/',
  /** Das Workbook auf der Seite der Try-a-Life-Methode (seit 21.11.2026; die Seiten zu Modul 1 und 2 leiten auf /try-a-life/ weiter) */
  workbook: '/try-a-life/#workbook',
  /** Wechsel vom Workbook zur App mit Anrechnung (Kurzlink /upgrade) */
  upgrade: '/try-a-life/#upgrade',
  /** Methode, Rolle, Grundlagen und Grenzen (neu 30.10.2026) */
  wieIchArbeite: '/wie-ich-arbeite/',
  ueberMich: '/ueber-mich/',
  impressum: '/impressum/',
  datenschutz: '/datenschutz/',
  // Die Widerrufsbelehrung für das gedruckte Workbook entfällt seit 21.11.2026 (/widerruf/ leitet weiter); Käufe laufen über Digistore24.
  /** Bestätigungsseite nach dem Klick auf den Link in der Double-Opt-in-Mail (beide Brevo-Formulare). Immer noindex, Adresse nicht ändern. */
  dankeAnmeldung: '/danke/anmeldung/',
  /** Seite der Try-a-Life-Methode mit App und Workbook (seit 21.11.2026, vorher Landingpage der App). Ziel des QR-Codes im Jahresabschluss-Journal, Adresse nicht ändern. */
  tryALife: '/try-a-life/',
  /** Landingpage des kostenlosen Jahresabschluss-Journals (neu 11.11.2026). Ziel des Links in der Instagram-Bio, Adresse nicht ändern. */
  journal: '/journal/',
  /** Das Journal zum Ausfüllen direkt im Browser, Ziel des Links „Direkt am Handy ausfüllen“ in Journal-Mail 1 (neu 16.12.2026). Adresse nicht ändern. */
  journalAusfuellen: '/journal/ausfuellen/',
  /** Übersicht aller Angebote, Journal und Try a Life zuerst (neu 16.11.2026). Ziel des Menüpunkts „Angebote“. */
  angebote: '/angebote/',
  /** Ratgeber mit Artikeln; Artikel liegen unter /ratgeber/<slug>/ (Quelltexte in src/ratgeber/) */
  ratgeber: '/ratgeber/',
  /** Infoseite für Affiliates im Partnerprogramm über Digistore24 (neu 09.12.2026), nicht in Suche und Navigation */
  partner: '/partner/',
  /** Vergleich der Formate mit Einzelcoaching (Ratgeberartikel, neu 19.11.2026 nach dem Audit von heycatch) */
  vergleich: '/ratgeber/selbstcoaching-vergleich/',
  /** Anker der Interessentenliste auf der Startseite */
  liste: '/#liste',
} as const;

export type NavPunkt = { label: string; href: string };

/**
 * Reiter in Alltagssprache (entschieden 30.10.2026, ersetzt „Entwerfen“ und „Manifestieren“).
 * Modul 2 entfällt auf der Website (Entscheidung 6 im Startplan, 21.11.2026).
 */
export const hauptnavigation: NavPunkt[] = [
  { label: 'Angebote', href: seiten.angebote },
  { label: 'Ratgeber', href: seiten.ratgeber },
  { label: 'Über mich', href: seiten.ueberMich },
];

/**
 * Knopf rechts im Kopfbereich: immer das aktuelle Hauptangebot (Neugestaltung, entschieden 16.11.2026).
 * Der Wechsel greift mit dem Deploy, der Try a Life auf „verfuegbar“ stellt.
 */
// Christine, 16.11.2026: Der Knopf wechselt, sobald Try a Life kaufbar ist (Status „verfuegbar“ in angebote.ts), nicht an einem Datum.
export const kopfKnopf = {
  vorher: { text: 'Gratis-Journal', ziel: seiten.journal },
  nachher: { text: 'Try a Life', ziel: seiten.tryALife },
} as const;

export function aktuellerKopfKnopf(tryALifeVerfuegbar: boolean): { text: string; ziel: string } {
  return tryALifeVerfuegbar ? kopfKnopf.nachher : kopfKnopf.vorher;
}

/**
 * Hinweisleiste über dem Kopf auf jeder Seite (entschieden 16.11.2026: schließen erlaubt).
 * Geschlossen bleibt sie `wiederNachTagen` Tage aus. Für ein neues Thema `kennung` ändern, dann sehen alle sie wieder.
 * Ab dem Start von Try a Life auf die Verkaufsseite umstellen (Text, Linktext, Ziel, Kennung).
 */
export const hinweisleiste = {
  // Seit 18.11.2026 auf Try a Life (Christine); vorher das Journal (kennung 'journal-2026-11'). Wortlaut Vorschlag.
  aktiv: true,
  kennung: 'try-a-life-2026-11',
  marke: 'Neu',
  /** 'app': Waldgrün und Zitrone aus Try a Life, App-Symbol, fett „Try a Life ist da“ vor dem Text (am Handy nur das); sonst Terrakotta */
  design: 'app',
  text: 'die Life-Coaching-App im Format eines Cozy Games.',
  textOhneBild: 'Try a Life ist da: die Life-Coaching-App im Format eines Cozy Games.',
  linkText: 'Ansehen',
  ziel: seiten.tryALife,
  /** Auf diesen Seiten (Anfang des Pfads) erscheint die Leiste nicht */
  // Journal seit 15.12.2026 ohne Leiste: die Seite hat nur ein Ziel (Christine)
  ausblendenAuf: [seiten.tryALife, seiten.journal, '/danke/'],
  wiederNachTagen: 7,
} as const;

/**
 * Try a Life auf der Angebotsseite, solange es noch nicht buchbar ist.
 * `start` erscheint öffentlich (entschieden 16.11.2026: Start Anfang Januar). Bei Verschiebung nur hier ändern.
 */
export const tryALifeAnkuendigung = {
  // Christine, 16.11.2026: kein Datum nennen, Start, sobald die Vollversion online ist.
  // Seit 18.11.2026 kaufbar (Kaufknopf vor der Freigabe durch Digistore24 live, Christine); Wortlaut Vorschlag.
  status: 'Jetzt verfügbar',
  brevoListe: '9',
} as const;

export const fussnavigation: NavPunkt[] = [
  { label: 'Wie ich arbeite', href: seiten.wieIchArbeite },
  { label: 'Impressum', href: seiten.impressum },
  { label: 'Datenschutz', href: seiten.datenschutz },
];

/**
 * Interessentenliste über Brevo (Double-Opt-in).
 *
 * Einrichtung in Brevo (Konto von Christine):
 * 1. Kontakte → Listen: eine Liste je Interesse anlegen (siehe `interessen`) und die Listen-IDs notieren.
 * 2. Kontakte → Formulare: ein Anmeldeformular mit Double-Opt-in anlegen, E-Mail-Feld und
 *    Listenauswahl („Liste vom Kontakt auswählen lassen“) mit den fünf Listen.
 * 3. Unter „Teilen“ den HTML-Code anzeigen und daraus die Adresse im Attribut `action` des
 *    <form>-Elements kopieren (beginnt mit https://…sibforms.com/serve/…). Diese Adresse hier eintragen.
 * 4. Die Listen-IDs unten bei `brevoListe` eintragen. Stand 11.11.2026: #9 Try a Life · Warteliste, #10 Life&Lemons · Newsletter,
 *    #11 Life&Lemons · Jahresabschluss-Journal, #12 Modul 2 · Warteliste. Stand 21.11.2026: Im Formular stehen #10 und #12,
 *    die Website zeigt nur #10; #9 ist in Brevo gelöscht, #13 und #14 (Käuferinnen) füllt die Edge Function digistore-ipn. Interessen ohne Liste blendet das Formular aus,
 *    sobald Brevo angebunden ist. Selbstlernkurs, Club und Einzel-Track seit 16.11.2026 entfernt.
 * 5. Einstellungen → Kontakte → „Per-contact pixel tracking consent“: „Track contacts whose consent is unknown“ auf „No“
 *    stellen und kein Zustimmungsfeld für Tracking ins Formular aufnehmen. Die Datenschutzerklärung sagt zu, dass
 *    Öffnungen und Klicks nicht ausgewertet werden (entschieden 19.10.2026).
 *
 * Die Formular-Adresse ist öffentlich und kein geheimer Schlüssel. Ein API-Schlüssel gehört nie hierher.
 * Solange `formularAdresse` leer ist, zeigt die Website statt des Formulars einen Hinweis mit E-Mail-Link.
 */
export const newsletter = {
  /** Formular „Life&Lemons · Website-Interessentenliste“ (DOI-Vorlage #35, Weiterleitung nach Bestätigung: /danke/anmeldung/) */
  formularAdresse:
    'https://4a5bfe6e.sibforms.com/serve/MUIFAID8cU88NfIJIc1KyqKZbQCte9MW0MRcEExD8IFaz26_RXidRSxtFutp0raFQ9bju3pZ8UncFAtIHALQlQz9d8xDMXcYO_3nH9Nivx0XWuK2SdD5ilEA9uo7o90ESd02wf9ObZEttSO3EtuRl7bA9SRiPPMGECyEGf5rYI-K_ukaAKVJKs7qhezECfHXQPwNiZVBs15X5519Dw==',
  /** Name des Listenfelds laut HTML-Code des Brevo-Formulars (Feld „Mehrere Listen“); Werte sind die Listen-IDs */
  listenFeld: 'lists_25[]',
  interessen: [
    { id: 'tryalife', label: 'die Life-Coaching-App „Try a Life“', brevoListe: '9' },
    // Modul 2 entfällt auf der Website (Entscheidung 6 im Startplan, 21.11.2026), die Kontakte in Liste #12 bleiben in Brevo.
    // Statt dessen der Newsletter (#10), am 21.11.2026 im Brevo-Formular als Liste ergänzt (Wortlaut Vorschlag zur Freigabe).
    { id: 'newsletter', label: 'meinen Newsletter mit Impulsen zu Orientierung und Lebenszielen', brevoListe: '10' },
  ],
  /**
   * PLATZHALTER: Einwilligungstext. Vor dem Livegang durch den Text aus dem Brevo-Formular ersetzen
   * und fachlich prüfen lassen.
   */
  einwilligung:
    'Mit dem Eintragen willigst du ein, dass ich dir zu den ausgewählten Themen E-Mails schicke. Du bekommst zuerst eine E-Mail, mit der du deine Anmeldung bestätigst. Der Versand läuft über Brevo. Abmelden kannst du dich jederzeit über den Link in jeder E-Mail.',
} as const;

/**
 * Jahresabschluss-Journal (Freebie) über Brevo, Double-Opt-in.
 * Formular in Brevo: „Life&Lemons · Jahresabschluss-Journal“, Listen #11 (Journal) und #10 (Newsletter),
 * Bestätigungsvorlage #30, Begrüßungsstrecke mit den Vorlagen #31 bis #34.
 * Weiterleitung nach Bestätigung: /danke/anmeldung/. Felder: EMAIL, email_address_check (leer), locale=de.
 * Die PDFs liegen unter /downloads/ und sind nur über den Link in Mail 1 gedacht (noindex per netlify.toml).
 */
export const journal = {
  formularAdresse:
    'https://4a5bfe6e.sibforms.com/serve/MUIFALvNua3a2SKheEJruF9UepLFsEZhRKQbIMwiMRK78ohXuj4H1hq5ty6Vdj_QHionxAxF1SJ2mtsUrq6mkw2z_LrAOCk5H2lByN_5cvk7jX_bXAUVB8SRmZz71doOTczobXlcKmuR8FlFEjYtMy-bVtq3jk_D-AFDK9wdTsUGtBVdu5cR4Gw7ncEilNUMzUFyWHBKlKOiNg1E5g==',
  downloads: {
    tablet: '/downloads/jahresabschluss-journal-tablet.pdf',
    druck: '/downloads/jahresabschluss-journal-druck.pdf',
    ausfuellbar: '/downloads/jahresabschluss-journal-ausfuellbar.pdf',
  },
} as const;

/**
 * Freie Vorlagen zum direkten Download ohne Anmeldung (Entscheidung Christine, 25.11.2026), verlinkt aus Ratgeberartikeln.
 * Liegen ebenfalls unter /downloads/ (noindex per netlify.toml): Gefunden werden soll der Artikel, nicht das PDF.
 * Bauskript: Coaching/Digitale-Produkte/Freebie/_Quelle_Journal/lebensrad_vorlage.py
 */
export const vorlagen = {
  lebensrad: {
    pfad: '/downloads/lebensrad-vorlage.pdf',
    umfang: 'Kostenlos · PDF · 3 Seiten',
  },
} as const;

export type VorlageId = keyof typeof vorlagen;

export type InteresseId = (typeof newsletter.interessen)[number]['id'];

/** Baut einen mailto-Link mit vorbefülltem Betreff und optional Text. */
export function anfrageLink(betreff: string, text?: string): string {
  const teile = [`subject=${encodeURIComponent(betreff)}`];
  if (text) teile.push(`body=${encodeURIComponent(text)}`);
  return `mailto:${site.kontaktEmail}?${teile.join('&')}`;
}

/**
 * Einwilligung in die Messung. Seit 20.11.2026 gilt sie gemeinsam für HeyCatch (Nutzung, src/scripts/analytics.ts)
 * und für die Leistungsmessung von Netlify. Der Hinweis erscheint immer, solange keine gültige Entscheidung gespeichert ist.
 *
 * Leistungsmessung von Netlify („Real User Monitoring“), nur mit Einwilligung (entschieden 19.10.2026).
 *
 * Netlify fügt das Messskript auf der Live-Seite selbst ein, die Website kann das Laden nicht verhindern.
 * Deshalb hält ein kleines Skript im <head> (Base.astro) jede Übertragung an `host` zurück, bis die Besucherin
 * im Hinweis „Zulassen“ gewählt hat. Ohne Einwilligung verlässt keine Messung den Browser.
 *
 * Geprüft am 19.10.2026: Das Skript sendet Seitenadresse, Betriebssystem, Bildschirmgröße und Ladezeiten
 * an `host`, setzt keine Cookies und speichert nichts im Browser. Ändert Netlify die Zieladresse,
 * muss `host` angepasst werden, sonst greift die Sperre nicht.
 */
export const messung = {
  host: 'ingesteer.services-prod.nsvcs.net',
  /** Hier merkt sich der Browser die Entscheidung („ja:<Zeitpunkt>“ oder „nein:<Zeitpunkt>“) */
  speicherSchluessel: 'lifeandlemons-einwilligung-messung',
  /** Nach dieser Zeit wird erneut gefragt */
  gueltigTage: 365,
} as const;
