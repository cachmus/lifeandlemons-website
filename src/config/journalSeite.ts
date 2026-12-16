/**
 * Inhalt der Seite „Journal direkt ausfüllen“ (/journal/ausfuellen/, neu 16.12.2026, Christine:
 * „Downloads aus den E-Mails so lassen, aber Link zur Seite mit ‚direkt am Handy ausfüllen‘ addieren“).
 *
 * Quelle aller Journaltexte: public/downloads/jahresabschluss-journal-ausfuellbar.pdf (V7 vom 09.12.2026), wortgleich.
 * Weggelassen sind nur Sätze, die die Bedienung der PDF beschreiben (Ringe anklicken, Datei speichern, Seitenzahlen,
 * „Inhalt“ unten auf jeder Seite) und die Seite „Wie es weitergehen kann“ mit Preisen (Preise nur in angebote.ts).
 * Die Feldnamen entsprechen den Feldern der ausfüllbaren PDF (f001 …), damit beide Fassungen dieselbe Ordnung haben.
 *
 * `ui`: neue Bedien- und Hinweistexte für die Seite. Diese und alle Änderungen am Journaltext freigegeben von Christine am 16.12.2026.
 */

export type Feld =
  | { typ: 'text'; id: string; label: string; hilfe?: string; satzanfang?: string; zeilen?: number }
  | { typ: 'zeile'; id: string; label: string; hilfe?: string; satzanfang?: string };

export type Block =
  | { art: 'absatz'; text: string }
  | { art: 'gedanke'; text: string }
  | { art: 'stichworte'; woerter: string[] }
  | { art: 'merke'; text: string }
  | { art: 'felder'; felder: Feld[]; spalten?: 2 | 3 }
  | { art: 'lebensrad' }
  | { art: 'gefuehle' }
  | { art: 'whotobe' }
  | { art: 'rueckwaerts' }
  | { art: 'wenndann' }
  | { art: 'kompass' }
  | { art: 'monatsfragen' }
  | { art: 'selbstcheck' }
  | { art: 'fazit'; feld: Feld }
  | { art: 'bezug'; titel: string; felder: { id: string; label: string; satzanfang?: string }[] }
  | { art: 'satzwahl' }
  | { art: 'werteliste' }
  | { art: 'kalender' }
  | { art: 'weiter'; text: string };

export type Uebung = { nr: string; titel: string; minuten: number; kurzweg?: boolean; bloecke: Block[] };
export type Teil = { nr: number; titel: string; kopf: string; einleitung: string[]; uebungen: Uebung[] };

export const kopf = {
  label: 'Das Jahresabschluss-Journal',
  titel: 'Wer will ich in 12 Monaten sein?',
  unterzeile: 'Schließ dein Jahr ab, beschreib, wie du in einem Jahr leben willst, und leg deinen ersten Schritt fest. Mit Who-to-be-Liste statt Vorsätzen.',
};

/** Journal Seite 2 */
export const willkommen = {
  titel: 'Schön, dass du hier bist.',
  absaetze: [
    'Zwischen den Jahren wird es für viele von uns ein paar Tage ruhiger. Oft meldet sich dann eine Frage, für die im Alltag kein Platz ist: Was will ich eigentlich wirklich? Dieses Journal gibt ihr Raum. Wir schauen zuerst auf dein Jahr zurück und dann 12 Monate nach vorn.',
    'Vielleicht läuft bei dir vieles gut, und trotzdem fühlt sich manches nicht mehr ganz nach dir an. Vielleicht hast du dir auch schon oft etwas vorgenommen, das im Februar wieder versandet ist. Deshalb beginnt dieses Journal bei einer Frage, die auf keiner Vorsatzliste steht: Wer will ich sein? Deine Who-to-be-Liste beschreibt, wie du durch deinen Alltag gehst, und sie bleibt gültig, auch wenn eine Woche anders läuft als geplant. Von diesem Bild aus planst du rückwärts, bis du bei einem ersten Schritt ankommst, der in die nächsten 72 Stunden passt. Umwerfen musst du dafür nichts.',
  ],
};

/** Journal Seite 3, ohne „Wie schreibe ich hinein?“ (gilt für die PDF) und ohne die Zitronenleiste */
export const fragen = [
  { frage: 'Wie viel Zeit brauche ich?', antwort: 'Für alle sechs Teile brauchst du rund 90 Minuten. Am besten verteilst du sie auf zwei oder drei Abende. Bei jedem Teil steht, wie lange er ungefähr dauert.' },
  { frage: 'Und wenn ich wenig Zeit habe?', antwort: 'Dann geh den Kurzweg. Vier Übungen tragen eine kleine Zitrone. Mit ihnen kommst du in rund 35 Minuten von deinem Rückblick bis zu deinem ersten Schritt.' },
  { frage: 'Muss ich alle Fragen beantworten?', antwort: 'Nein. Überspring, was gerade nicht passt, und komm später zurück. Stichworte reichen. Richtige oder falsche Antworten gibt es hier nicht, wichtig ist nur, dass sie von dir stammen.' },
  { frage: 'Was mache ich, wenn mir eine Frage schwerfällt?', antwort: 'Schreib den ersten Gedanken auf, auch wenn er unfertig ist. Oft hilft es, die Frage einen Tag liegen zu lassen. Wenn dir das Bild von deinem Leben in 12 Monaten schwerfällt, ist das eine nützliche Beobachtung. Am Ende des Journals kommst du darauf zurück.' },
];

export const zweck = {
  titel: 'Wofür dieses Journal gedacht ist',
  absaetze: [
    'Dieses Journal dient der Selbstreflexion und der Gestaltung deines Lebens. Es ist kein psychotherapeutisches oder medizinisches Angebot und ersetzt keine Behandlung. Du musst hier nichts Belastendes aufarbeiten, und du darfst jede Frage überspringen.',
    'Wenn du dich über Wochen niedergeschlagen oder hoffnungslos fühlst, wende dich bitte an deine Hausärztin oder deinen Hausarzt oder an eine Psychotherapeutin oder einen Psychotherapeuten. In einer akuten Krise erreichst du die Telefonseelsorge rund um die Uhr kostenlos unter 0800 111 0 111.',
  ],
};

export const lebensradBereiche = [
  { id: 'familie', name: 'Familie' },
  { id: 'freundschaft', name: 'Freundschaft' },
  { id: 'liebe', name: 'Liebe' },
  { id: 'koerper', name: 'Körper' },
  { id: 'innenleben', name: 'Innenleben' },
  { id: 'entwicklung', name: 'Entwicklung' },
  { id: 'geld', name: 'Geld' },
  { id: 'beitrag', name: 'Beitrag' },
  { id: 'freude', name: 'Freude' },
];

export const whoToBeSaetze = [
  'Ich bin jemand, der …',
  'Mit Herausforderungen gehe ich so um, dass …',
  'Ich entscheide mich häufiger für …',
  'Ich tue weniger … und mehr …',
  'Andere erkennen an meinem Verhalten, dass …',
];

export const selbstcheck = [
  { id: 'check0', titel: 'Klarheit', satz: 'Ich habe ein klares Bild davon, wer ich in 12 Monaten sein will.' },
  { id: 'check1', titel: 'Passung', satz: 'Dieses Bild fühlt sich nach mir an und nicht nach den Erwartungen anderer.' },
  { id: 'check2', titel: 'Lust', satz: 'Ich habe Lust, mit meinem ersten Schritt anzufangen.' },
  { id: 'check3', titel: 'Plan', satz: 'Ich weiß, was ich tue, wenn mein Plan ins Stocken gerät.' },
];

export const teile: Teil[] = [
  {
    nr: 1,
    titel: 'Was dein Jahr dir gezeigt hat',
    kopf: 'Rückblick auf dein Jahr · rund 20 Minuten',
    einleitung: ['Wir beginnen mit dem Blick zurück, damit du im neuen Jahr auf dem aufbaust, was dir schon Kraft gegeben hat. Am Ende dieses Teils weißt du, was dir Kraft gegeben hat, was dich Kraft gekostet hat und was du beibehalten möchtest.'],
    uebungen: [
      {
        nr: '1.1',
        titel: 'Dein Lebensrad heute',
        minuten: 5,
        bloecke: [
          // Satz zur Bedienung der Ringe in der PDF weggelassen
          { art: 'absatz', text: 'Bewerte jeden der neun Bereiche von 1 bis 10. **1 heißt: kommt gerade deutlich zu kurz. 10 heißt: läuft gerade richtig gut.**' },
          { art: 'lebensrad' },
          {
            art: 'felder',
            spalten: 2,
            felder: [
              { typ: 'text', id: 'f001', label: 'Das läuft gerade am besten' },
              { typ: 'text', id: 'f002', label: 'Das kommt gerade am meisten zu kurz' },
            ],
          },
          { art: 'merke', text: 'Das Lebensrad ist eine gängige Übung aus dem Coaching. Im Workbook und in der App „Try a Life“ steht es am Anfang.' },
        ],
      },
      {
        nr: '1.2',
        titel: 'Dein Jahr in vier Feldern',
        minuten: 8,
        kurzweg: true,
        bloecke: [
          { art: 'absatz', text: 'Nimm deinen Kalender und die Fotos auf deinem Handy zur Hand, damit auch die Monate Platz bekommen, die schon weit zurückliegen. Schreib in jedes Feld zwei oder drei Stichworte.' },
          {
            art: 'felder',
            spalten: 2,
            felder: [
              { typ: 'text', id: 'f003', label: 'Darauf bin ich stolz', hilfe: 'Momente, für die du dich überwinden musstest' },
              { typ: 'text', id: 'f004', label: 'Da habe ich mich lebendig gefühlt', hilfe: 'Tätigkeiten, Menschen und Orte' },
              { typ: 'text', id: 'f005', label: 'Das hat mich Kraft gekostet', hilfe: 'ohne Wertung, nur als Beobachtung' },
              { typ: 'text', id: 'f006', label: 'Das habe ich über mich gelernt', hilfe: 'etwas, das du vor einem Jahr noch nicht wusstest' },
            ],
          },
        ],
      },
      {
        nr: '1.3',
        titel: 'Was du beibehältst und was hierbleibt',
        minuten: 5,
        bloecke: [
          { art: 'absatz', text: 'Schreib links auf, was du im nächsten Jahr beibehalten möchtest. Rechts steht, was hierbleibt: eine Gewohnheit, eine Erwartung oder ein Satz über dich, den du nicht mit ins neue Jahr nehmen willst. So bekommt dein Abschied vom alten Jahr eine Richtung.' },
          {
            art: 'felder',
            spalten: 2,
            felder: [
              { typ: 'text', id: 'f007', label: 'Das möchte ich im nächsten Jahr beibehalten' },
              { typ: 'text', id: 'f008', label: 'Das lasse ich im alten Jahr' },
            ],
          },
        ],
      },
      {
        nr: '1.4',
        titel: 'Ein Titel für dein Jahr',
        minuten: 2,
        bloecke: [
          { art: 'absatz', text: 'Gib deinem Jahr einen Titel, als wäre es ein Kapitel in einem Buch über dein Leben.' },
          { art: 'felder', felder: [{ typ: 'zeile', id: 'f009', label: 'Mein Jahr', satzanfang: 'Mein Jahr:' }] },
          { art: 'fazit', feld: { typ: 'text', id: 'f010', label: 'Dein Fazit', satzanfang: 'Dieses Jahr hat mir gezeigt, dass ich …', zeilen: 2 } },
          { art: 'weiter', text: 'Mit diesem Titel ist dein Jahr abgeschlossen. In Teil 2 schauen wir 12 Monate nach vorn.' },
        ],
      },
    ],
  },
  {
    nr: 2,
    titel: 'Wer du in 12 Monaten sein willst',
    kopf: 'Vision und Who-to-be-Liste · rund 25 Minuten',
    einleitung: ['Jetzt schauen wir nach vorn. Viele von uns wissen ziemlich genau, was andere von ihnen erwarten, und deutlich weniger genau, was sie selbst wollen. Deshalb geht es in diesem Teil zuerst darum, wer du sein willst, und erst danach um das, was du erreichen willst. Du beschreibst eine Richtung, die dich anzieht, und keine Vorhersage. Dein Bild darfst du jederzeit ändern.'],
    uebungen: [
      {
        nr: '2.1',
        titel: 'Dein Rückblick aus der Zukunft',
        minuten: 12,
        kurzweg: true,
        bloecke: [
          { art: 'gedanke', text: 'Stell dir vor, es ist heute in einem Jahr. Es ist Abend, du sitzt an einem Ort, an dem du gern bist, und schaust auf die letzten 12 Monate zurück. Du hast dein Leben in dieser Zeit bewusster gestaltet und bist zufrieden mit dem, was du getan und gewagt hast.' },
          { art: 'absatz', text: 'Schreib in Ich-Form auf, wie dein Leben an diesem Abend aussieht. Je konkreter du wirst, desto greifbarer wird das Bild, auf das du zugehst. Diese Stichworte helfen dir beim Erkunden:' },
          { art: 'stichworte', woerter: ['dein Alltag', 'dein Lebensgefühl', 'Menschen um dich', 'deine Gewohnheiten', 'deine Entscheidungen', 'was dir wichtig ist'] },
          { art: 'felder', felder: [{ typ: 'text', id: 'f011', label: 'Dein Rückblick aus der Zukunft', satzanfang: 'Ich bin froh, dass ich …', zeilen: 8 }] },
        ],
      },
      {
        nr: '2.2',
        titel: 'Dein Lebensgefühl im neuen Jahr',
        minuten: 3,
        bloecke: [
          { art: 'absatz', text: 'Wähle drei Wörter dafür, wie du dich in den nächsten 12 Monaten die meiste Zeit fühlen willst. Schreib zu jedem auf, woran du im Alltag merkst, dass es da ist. Daran misst du später Entscheidungen, Termine und Anfragen.' },
          { art: 'gefuehle' },
        ],
      },
      {
        nr: '2.3',
        titel: 'Deine Who-to-be-Liste',
        minuten: 10,
        kurzweg: true,
        bloecke: [
          { art: 'absatz', text: 'Ergänze die Satzanfänge. Jeder Satz beschreibt etwas, das du regelmäßig tust und das ein anderer Mensch beobachten könnte. Ein Beispiel: „Ich bin jemand, der um 22 Uhr das Handy weglegt.“ Schreib daneben den Wert, der hinter dem Satz steht, etwa Gelassenheit, Verbundenheit oder Mut.' },
          { art: 'werteliste' },
          { art: 'whotobe' },
          { art: 'merke', text: '**Die Sollte-Probe.** Lies jeden Satz laut. Wenn er sich nach „sollte“ anfühlt oder nach dem, was andere von dir erwarten, streich ihn. So bleibt nur, was du selbst willst. Markier danach im Kreis links die drei Sätze, die dir am meisten bedeuten.' },
          { art: 'fazit', feld: { typ: 'text', id: 'f028', label: 'Dein Fazit', satzanfang: 'In 12 Monaten bin ich vor allem jemand, der …', zeilen: 2 } },
        ],
      },
    ],
  },
  {
    nr: 3,
    titel: 'Vom Ziel zurück bis heute',
    kopf: 'Rückwärtsplanung und Ressourcen · rund 15 Minuten',
    einleitung: ['Wir holen dein Bild jetzt in deinen Kalender, damit aus „irgendwann“ ein Datum wird. Dafür beginnen wir bei dem Tag in 12 Monaten und gehen rückwärts, bis wir bei den nächsten vier Wochen ankommen.'],
    uebungen: [
      {
        nr: '3.1',
        titel: 'Dein Weg rückwärts',
        minuten: 8,
        bloecke: [
          { art: 'absatz', text: 'Wähle einen deiner drei Sätze aus Übung 2.3, mit dem du anfängst. Ein Satz reicht für den Anfang, damit deine Kraft an einer Stelle ankommt. Die anderen beiden behältst du auf deiner Kompass-Seite im Blick.' },
          { art: 'satzwahl' },
          { art: 'rueckwaerts' },
          { art: 'merke', text: 'Plane für jede Etappe mehr Zeit ein, als es sich im ersten Moment anfühlt. Fast alle Vorhaben dauern länger als gedacht.' },
        ],
      },
      {
        nr: '3.2',
        titel: 'Was du schon hast',
        minuten: 7,
        bloecke: [
          { art: 'absatz', text: 'Für deinen Weg fängst du nicht bei null an. Sammle, worauf du bauen kannst, und halte fest, wo du Unterstützung brauchst.' },
          {
            art: 'felder',
            spalten: 3,
            felder: [
              { typ: 'text', id: 'f033', label: 'Das kann ich schon', hilfe: 'Fähigkeiten und Erfahrungen' },
              { typ: 'text', id: 'f034', label: 'Diese Menschen stehen hinter mir', hilfe: 'Namen genügen' },
              { typ: 'text', id: 'f035', label: 'Das steht mir zur Verfügung', hilfe: 'Zeit, Geld, Orte, Werkzeuge' },
            ],
          },
          { art: 'fazit', feld: { typ: 'text', id: 'f038', label: 'Dein Fazit', satzanfang: 'Am meisten verlassen kann ich mich auf …', zeilen: 2 } },
          {
            art: 'felder',
            felder: [
              { typ: 'text', id: 'f036', label: 'Hier brauche ich Unterstützung, und von wem' },
              { typ: 'text', id: 'f037', label: 'Das bekommt im neuen Jahr weniger Raum, damit mein Vorhaben Platz hat' },
            ],
          },
          { art: 'weiter', text: 'In Teil 4 planen wir die Wochen ein, in denen es hakt.' },
        ],
      },
    ],
  },
  {
    nr: 4,
    titel: 'Wenn es hakt',
    kopf: 'Hindernisse und Wenn-dann-Pläne · rund 10 Minuten',
    einleitung: ['Die Psychologin Gabriele Oettingen hat untersucht, warum positives Träumen allein eher bremst. In ihren Studien kamen Menschen eher ins Handeln, wenn sie sich neben dem Wunsch auch das Hindernis vorstellten. Deshalb planen wir jetzt die Wochen ein, in denen es hakt. Manches, was dich aufhält, ist ganz real: volle Wochen, Kinder, Geld, Verpflichtungen. Ein Hindernis ist deshalb eine Information über deinen Alltag und keine Niederlage.'],
    uebungen: [
      {
        nr: '4.1',
        titel: 'Was dich aufhalten könnte',
        minuten: 3,
        bloecke: [
          {
            art: 'felder',
            spalten: 2,
            felder: [
              { typ: 'text', id: 'f039', label: 'Ein äußeres Hindernis', hilfe: 'zum Beispiel volle Wochen, Krankheitstage, Schulferien' },
              { typ: 'text', id: 'f040', label: 'Ein inneres Hindernis', hilfe: 'zum Beispiel ein Gedanke, eine Gewohnheit, ein Gefühl' },
            ],
          },
        ],
      },
      {
        nr: '4.2',
        titel: 'Deine Wenn-dann-Pläne',
        minuten: 5,
        bloecke: [
          { art: 'absatz', text: 'Ein Wenn-dann-Plan verknüpft eine Situation mit einer Handlung. So entscheidest du heute, was du tust, sobald die Situation eintritt. Ein Beispiel: „Wenn ich merke, dass ich meinen Schritt aufschiebe, dann arbeite ich zunächst nur fünf Minuten daran.“' },
          { art: 'wenndann' },
        ],
      },
      {
        nr: '4.3',
        titel: 'Deine Mindestversion',
        minuten: 2,
        bloecke: [
          // Erläuterung neu (Christine, 16.12.2026: Vorhaben und Beleg nutzerfreundlich erklären), freigegeben 16.12.2026
          { art: 'absatz', text: 'Dein Vorhaben ist der Satz, mit dem du in Übung 3.1 anfängst, mit deinem Plan für die nächsten vier Wochen. Die Mindestversion ist seine kleinste Form: das, was du auch in einer vollen oder schwachen Woche noch schaffst. So reißt der Faden nicht ab, und du musst nach einer schwierigen Woche nicht von vorn beginnen.' },
          { art: 'bezug', titel: 'Dein Vorhaben aus Übung 3.1', felder: [{ id: 'f029', label: 'Mit diesem Satz fange ich an' }, { id: 'f032', label: 'Die nächsten vier Wochen' }] },
          { art: 'felder', felder: [{ typ: 'text', id: 'f045', label: 'Meine Mindestversion', hilfe: 'Die kleinste Version meines Vorhabens, die ich auch in einer schlechten Woche schaffe', zeilen: 2 }] },
          { art: 'absatz', text: 'Schau zum Schluss in Übung 1.2 unter „Darauf bin ich stolz“: Welcher Moment aus diesem Jahr zeigt dir, dass du so etwas schon einmal geschafft hast?' },
          { art: 'bezug', titel: 'Aus Übung 1.2', felder: [{ id: 'f003', label: 'Darauf bin ich stolz' }] },
          { art: 'felder', felder: [{ typ: 'text', id: 'f046', label: 'Mein Beleg aus diesem Jahr', hilfe: 'Dieser Moment zeigt, dass ich so etwas schon geschafft habe', zeilen: 2 }] },
        ],
      },
    ],
  },
  {
    nr: 5,
    titel: 'Mein Kompass für das neue Jahr',
    kopf: 'Kompass-Seite · rund 10 Minuten',
    // „Druck sie aus oder speichere sie als Bild“ gilt für die PDF; hier sichert „Als PDF sichern“ die Seite
    einleitung: ['Übertrag deine wichtigsten Antworten auf diese Seite.'],
    uebungen: [{ nr: '5', titel: 'Deine Kompass-Seite', minuten: 10, bloecke: [{ art: 'kompass' }] }],
  },
  {
    nr: 6,
    titel: 'Dein erster Schritt',
    kopf: 'Erster Schritt und Selbstcheck · rund 10 Minuten',
    einleitung: ['Zum Schluss legen wir fest, wann du anfängst, damit dein Bild nicht auf den richtigen Moment warten muss. Die Psychologin Daphna Oyserman hat gezeigt, dass Zukunftsbilder vor allem dann ins Handeln führen, wenn ein konkreter nächster Schritt dazugehört.'],
    uebungen: [
      {
        nr: '6.1',
        titel: 'Dein Schritt in den nächsten 72 Stunden',
        minuten: 5,
        kurzweg: true,
        bloecke: [
          { art: 'absatz', text: 'Wähle einen Schritt, der höchstens 30 Minuten dauert und zu deinen nächsten vier Wochen aus Teil 3 passt. Leg Tag, Uhrzeit und Ort fest und trag ihn danach in deinen Kalender ein.' },
          {
            art: 'felder',
            spalten: 2,
            felder: [
              { typ: 'text', id: 'f061', label: 'Mein Schritt', zeilen: 2 },
              { typ: 'zeile', id: 'f062', label: 'Tag und Uhrzeit' },
              { typ: 'zeile', id: 'f063', label: 'Ort' },
              { typ: 'text', id: 'f064', label: 'Falls er mir zu groß vorkommt, mache ich stattdessen', zeilen: 2 },
            ],
          },
        ],
      },
      {
        nr: '6.2',
        titel: 'Dein Blick auf den Kompass',
        minuten: 2,
        bloecke: [
          { art: 'absatz', text: 'Trag dir für den letzten Sonntag jedes Monats 15 Minuten ein. Mit deiner Kompass-Seite beantwortest du dann drei Fragen.' },
          { art: 'monatsfragen' },
          { art: 'kalender' },
        ],
      },
      {
        nr: '6.3',
        titel: 'Dein Selbstcheck',
        minuten: 3,
        bloecke: [
          { art: 'absatz', text: 'Dieser Check ist eine Momentaufnahme für dich selbst und kein psychologischer Test. Kreuze an, wie sehr jeder Satz heute auf dich zutrifft.' },
          { art: 'selbstcheck' },
          { art: 'gedanke', text: 'Eine Vision entsteht auf Papier. Ob sie zu mir passt, entdecke ich durch Erfahrungen im echten Leben.' },
          { art: 'felder', felder: [{ typ: 'text', id: 'f065', label: 'Was ich aus diesem Journal mitnehme', zeilen: 3 }] },
        ],
      },
    ],
  },
];

export const monatsfragen = ['Was hat diesen Monat funktioniert?', 'Wo bin ich abgewichen, und war das eine bewusste Entscheidung?', 'Was passe ich für den nächsten Monat an?'];

/** Journal Seite 15, „So liest du dein Ergebnis“ (Verweis „auf der nächsten Seite“ angepasst: Seite 16 ist hier nicht enthalten) */
export const auswertung = [
  '**Überwiegend 4 und 5:** Du hast eine Richtung und einen Plan. Dein Kompass und dein erster Schritt reichen für den Anfang.',
  '**Bei Klarheit oder Passung 3 oder weniger:** Dein Bild ist noch nicht ganz deins. Am Schreibtisch lässt sich das selten klären. Hilfreicher ist es, mehrere Möglichkeiten zu entwerfen und eine davon im Alltag auszuprobieren.',
  '**Bei Lust oder Plan 3 oder weniger:** Mach deinen ersten Schritt kleiner, bis er sich leicht anfühlt, und geh noch einmal zu deinen Wenn-dann-Plänen in Teil 4.',
];

/** Journal Seite 16, Schlusskasten: einzige Verbindung zu Try a Life auf dieser Seite */
export const weiter = {
  titel: 'Wie willst du wirklich leben?',
  text: 'Auf der Seite vergleichst du Workbook und App und probierst die App kostenlos aus.',
  knopf: 'Try a Life ansehen',
};

/** Journal Seite 17 */
export const grundlagen = {
  titel: 'Worauf sich die Übungen stützen',
  einleitung: 'Die Übungen in diesem Journal bauen auf psychologischer Forschung auf. Den Aufbau und die Reihenfolge habe ich selbst entwickelt. Ob das Journal als Ganzes wirkt, ist nicht wissenschaftlich untersucht.',
  punkte: [
    { titel: 'Who-to-be-Liste und Zukunftsbild', text: 'Hazel Markus und Paula Nurius beschreiben, wie unsere Vorstellungen davon, wer wir werden könnten, unser Handeln lenken. Daphna Oyserman zeigt, dass solche Bilder vor allem mit einem konkreten nächsten Schritt wirksam werden.', quelle: 'Markus, H. & Nurius, P. (1986). Possible selves. American Psychologist, 41(9), 954–969. · Oyserman, D. (2015). Pathways to Success Through Identity-Based Motivation. New York: Oxford University Press.' },
    { titel: 'Hindernisse mitdenken', text: 'Gabriele Oettingen hat das mentale Kontrastieren erforscht: den Wunsch und das Hindernis zusammen denken.', quelle: 'Oettingen, G. (2014). Rethinking Positive Thinking: Inside the New Science of Motivation. New York: Current.' },
    { titel: 'Wenn-dann-Pläne', text: 'Peter Gollwitzer hat untersucht, wie Vorhaben leichter umgesetzt werden, wenn sie mit einer konkreten Situation verknüpft sind.', quelle: 'Gollwitzer, P. M. (1999). Implementation intentions: Strong effects of simple plans. American Psychologist, 54(7), 493–503.' },
    { titel: 'Belege aus dem eigenen Jahr', text: 'Albert Bandura beschreibt, dass das Vertrauen in die eigene Handlungsfähigkeit vor allem aus eigenen Erfolgserfahrungen wächst.', quelle: 'Bandura, A. (1997). Self-efficacy: The exercise of control. New York: W. H. Freeman.' },
  ],
};

/**
 * Werte zur Orientierung, wortgleich aus dem Workbook (Lesefassung Band 1 final V46, Blatt 29 und 30;
 * in der App unter content/stationen/07-kompass/deine-werte.md). Auf der Website ergänzt am 16.12.2026
 * (Christine: „Wo kommen die Werte her? Es gibt noch keine Orientierungsliste wie im Workbook.“).
 */
export const werteliste = {
  titel: 'Werte zur Orientierung',
  gruppen: [
    ['Selbstbestimmung und Freiheit', 'Autonomie · Selbstbestimmung · Freiheit · Unabhängigkeit · Eigenverantwortung · Gestaltungsspielraum'],
    ['Beziehungen und Zugehörigkeit', 'Liebe · Nähe · Verbundenheit · Zugehörigkeit · Familie · Freundschaft · Vertrauen · Loyalität · Gemeinschaft'],
    ['Sicherheit und Stabilität', 'Sicherheit · Stabilität · Verlässlichkeit · Ordnung · Beständigkeit · Schutz · Ruhe · Gelassenheit'],
    ['Wachstum und Entfaltung', 'Wachstum · Lernen · Entwicklung · Neugier · Herausforderung · Meisterschaft · Entfaltung · Selbstverwirklichung'],
    ['Erfolg und Anerkennung', 'Erfolg · Leistung · Ambition · Kompetenz · Anerkennung · Wertschätzung · Status · Prestige · Respekt'],
    ['Einfluss und Wohlstand', 'Einfluss · Wirksamkeit · Verantwortung · Führung · Macht · Wohlstand · finanzieller Erfolg · materieller Komfort · Unabhängigkeit von Geldsorgen'],
    ['Freude und Genuss', 'Freude · Genuss · Vergnügen · Leichtigkeit · Lebenslust · Sinnlichkeit · Spiel · Humor'],
    ['Kreativität und Ausdruck', 'Kreativität · Ausdruck · Schönheit · Ästhetik · Originalität · Inspiration · Gestaltung'],
    ['Abenteuer und Freiheit vom Gewohnten', 'Abenteuer · Mut · Risiko · Herausforderung · Abwechslung · Vielfalt · Entdeckung · Bewegung · Spannung'],
    ['Beitrag und Haltung', 'Sinn · Beitrag · Gerechtigkeit · Fairness · Ehrlichkeit · Integrität · Mitgefühl · Hilfsbereitschaft · Verbundenheit mit anderen'],
    ['Gesundheit und Lebensweise', 'Gesundheit · Kraft · Vitalität · Natur · Einfachheit · Achtsamkeit · Ausgeglichenheit · Nachhaltigkeit'],
    ['Sinn, Glaube und innere Orientierung', 'Spiritualität · Glaube · Transzendenz · innerer Frieden · Dankbarkeit · Verbundenheit · Lebensphilosophie'],
  ].map(([gruppe, werte]) => ({ gruppe, werte: werte.split(' · ') })),
};

/** Farben der neun Bereiche im Lebensrad, wie in der App „Try a Life“ (src/features/karte/Lebensrad.tsx, Entscheidung 02.11.2026) */
export const radFarben = ['#F2C12E', '#EE9B2F', '#E46F2E', '#D2483A', '#B83A55', '#A8487F', '#85479A', '#61509E', '#44589F'];

/** Neue Bedien- und Hinweistexte (freigegeben von Christine, 16.12.2026) */
export const ui = {
  seitentitel: 'Dein Journal direkt ausfüllen',
  beschreibung: 'Das Jahresabschluss-Journal „Wer will ich in 12 Monaten sein?“ zum Ausfüllen direkt im Browser, am Handy, Tablet oder Laptop.',
  speicherTitel: 'Deine Antworten bleiben bei dir',
  speicherText:
    'Alles, was du hier schreibst, speichert dein Browser sofort auf diesem Gerät. Ich sehe deine Antworten nicht, und sie gehen an keinen Server. Auf einem anderen Gerät findest du sie deshalb nicht. Safari am iPhone löscht sie, wenn du die Seite sieben Tage nicht öffnest. Sichere dein Journal zwischendurch mit „Als PDF sichern“.',
  speicherFehler:
    'Dein Browser erlaubt gerade kein Speichern, zum Beispiel im privaten Modus. Du kannst trotzdem schreiben. Sichere dein Journal am Ende mit „Als PDF sichern“, sonst ist es nach dem Schließen weg.',
  gespeichert: 'Gespeichert',
  kurzweg: 'Nur den Kurzweg zeigen',
  inhaltTitel: 'Dein Weg durch das Journal',
  pdfKnopf: 'Als PDF sichern',
  pdfHinweis: 'Im nächsten Fenster wählst du „Als PDF speichern“ oder deinen Drucker.',
  loeschenKnopf: 'Alle Antworten löschen',
  loeschenFrage: 'Willst du alle Antworten auf diesem Gerät löschen? Das lässt sich nicht rückgängig machen.',
  kompassUebernehmen: 'Aus deinen Antworten übernehmen',
  kompassHinweis: 'Übernimmt deine Antworten aus den Teilen 2 bis 4 in die leeren Felder. Danach kannst du alles ändern.',
  lebensradOffen: 'noch offen',
  markieren: 'Einer meiner drei wichtigsten Sätze',
  termine: 'Die zwölf Termine stehen in meinem Kalender.',
  schlussTitel: 'Dein Journal ist fertig',
  schlussText: 'Sichere es jetzt als PDF, dann hast du alles beisammen, auch wenn dein Browser die Antworten irgendwann löscht.',
  pdfLink: 'Lieber als PDF zum Ausdrucken oder fürs Tablet? Die Links stehen in deiner E-Mail.',
  wertelisteKnopf: 'Werte zur Orientierung anzeigen',
  wertelisteHinweis: 'Wähle Werte, die zu deinem Satz passen, oder nimm ein eigenes Wort.',
  satzwahlTitel: 'Deine Sätze aus Übung 2.3',
  satzwahlHinweis: 'Tippe auf einen Satz, um ihn zu übernehmen.',
  satzwahlLeer: 'Hier erscheinen deine Sätze, sobald du in Übung 2.3 welche geschrieben hast.',
  bezugLeer: 'noch nichts eingetragen',
  /** 6.2: Titel und Begründung des Kalendereintrags (Christine: passenden Titel vorschlagen, besser erläutern, wieso) */
  kalenderTitel: 'Kompass-Termin: 15 Minuten für mein Jahr',
  kalenderWarum:
    'Warum dieser Termin? Im Alltag verschiebt sich vieles unbemerkt. In diesen 15 Minuten schaust du auf deine Kompass-Seite und prüfst, ob deine Wochen noch zu deinem Bild passen. Kleine Abweichungen fallen so früh auf, solange du sie leicht korrigieren kannst.',
  kalenderKnopf: 'Zwölf Termine in meinen Kalender laden',
  kalenderHinweis: 'Jeweils am letzten Sonntag des Monats um 19 Uhr, 15 Minuten. Die Uhrzeit kannst du danach in deinem Kalender ändern.',
  kalenderNotiz: 'Schau auf deine Kompass-Seite und beantworte drei Fragen: Was hat diesen Monat funktioniert? Wo bin ich abgewichen, und war das eine bewusste Entscheidung? Was passe ich für den nächsten Monat an?',
  ausdruckTitel: 'Mein Jahresabschluss-Journal',
  ausdruckDatum: 'Ausgefüllt am',
  kompassQuelle: {
    werte: 'die Werte hinter deinen drei wichtigsten Sätzen aus Übung 2.3',
    gefuehl: 'deine drei Wörter aus Übung 2.2',
    saetze: 'deine drei markierten Sätze aus Übung 2.3',
    anfang: 'dein Satz aus Übung 3.1',
    verlassen: 'dein Fazit aus Übung 3.2',
    hakt: 'dein erster Wenn-dann-Plan aus Übung 4.2',
    leitsatz: 'dein Fazit aus Übung 2.3',
  },
};
