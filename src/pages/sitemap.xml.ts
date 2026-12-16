/**
 * Sitemap für Suchmaschinen unter /sitemap.xml.
 * Enthält jede Seite aus src/pages automatisch, alle Ratgeberartikel und die Rubriken mit Artikeln, außer den Adressen in `ohneSuche` (src/config/site.ts).
 * In der Google Search Console einmal einreichen; danach liest Google sie selbst neu ein.
 * lastmod (seit 15.12.2026, Notion Nr. 55): echtes Änderungsdatum statt Build-Datum. Artikel: `aktualisiert` oder `veroeffentlicht`;
 * Rubriken und /ratgeber/: jüngster Artikel darin. Die übrigen Seiten haben kein gepflegtes Änderungsdatum (der Build läuft
 * ohne vollständigen Git-Verlauf), deshalb bleibt lastmod dort weg, statt ein falsches Datum zu nennen.
 */
import type { APIRoute } from 'astro';
import { site, inDerSuche } from '../config/site';
import { artikel, artikelPfad, themenMitArtikeln, themaPfad } from '../config/ratgeber';

const dateien = Object.keys(import.meta.glob('./**/*.astro'));

/** ./ueber-mich.astro → /ueber-mich/, ./index.astro → / */
function pfadAus(datei: string): string {
  const ohneEndung = datei.replace(/^\.\//, '').replace(/\.astro$/, '');
  const pfad = ohneEndung === 'index' ? '' : ohneEndung.replace(/\/index$/, '');
  return pfad ? `/${pfad}/` : '/';
}

const juengstes = (daten: string[]) => daten.sort().at(-1);
const artikelDatum = (a: (typeof artikel)[number]) => a.aktualisiert ?? a.veroeffentlicht;

export const GET: APIRoute = () => {
  const lastmod = new Map<string, string | undefined>();
  artikel.forEach((a) => lastmod.set(artikelPfad(a.slug), artikelDatum(a)));
  themenMitArtikeln.forEach((t) => lastmod.set(themaPfad(t.id), juengstes(artikel.filter((a) => a.thema === t.id).map(artikelDatum))));
  lastmod.set('/ratgeber/', juengstes(artikel.map(artikelDatum)));

  const adressen = site.indexierbar
    ? dateien
        .filter((datei) => !datei.includes('['))
        .map(pfadAus)
        .concat(artikel.map((a) => artikelPfad(a.slug)))
        .concat(themenMitArtikeln.map((t) => themaPfad(t.id)))
        .filter(inDerSuche)
        .sort()
    : [];

  const eintraege = adressen
    .map((pfad) => {
      const datum = lastmod.get(pfad);
      return `  <url><loc>${new URL(pfad, site.url).href}</loc>${datum ? `<lastmod>${datum}</lastmod>` : ''}</url>`;
    })
    .join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${eintraege}\n</urlset>\n`;

  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
