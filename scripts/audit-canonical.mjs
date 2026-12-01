/**
 * Audit de traçabilité des textes FR/EN des cultes.
 *
 * Pour chaque objet {fr, en} des cultes ciblés, vérifie si le texte est
 * recopiable mot pour mot depuis l'une des sources officielles :
 *  - Culte Bilingue, Diocèse de Goma, 2022 (usage local)
 *  - Book of Common Prayer 2006 / Livre de la Prière Commune 2016 (EAC)
 *
 * Usage : node scripts/audit-canonical.mjs
 */

import { readFile } from 'node:fs/promises';
import { MORNING_WORSHIP_SERVICE } from '../js/data/morning-worship.js';
import { HOLY_COMMUNION_SERVICE } from '../js/data/holy-communion.js';

const temp = 'C:/Users/Béni Ntibonera/AppData/Local/Temp/opencode';
const sources = {
  goma2022: `${temp}/goma-2022.txt`,
  kitabu1998: `${temp}/kitabu-1998.txt`,
  bcpEn2006: `${temp}/book-of-common-prayer-2006.txt`,
  bcpFr2016: `${temp}/livre-de-la-priere-commune-2016.txt`
};

const normalize = (value) => value
  .toLocaleLowerCase('fr')
  .normalize('NFD')
  .replace(/[\u0300-\u036f]/g, '')
  .replace(/[\u2018\u2019\u201a]/g, "'")
  .replace(/[^a-z0-9]+/g, ' ')
  .trim();

const corpus = {};
const speakerLabels = /^\s*(?:Minister and People|Celebrant and People|People and Celebrant|Minister|Celebrant|Leader|People|All|L['’]officiant|L['’]assemblée|Le peuple|Le célébrant|L['’]évêque|Le prêtre|Le diacre|Le lecteur|Lecteur)\s*:\s*/gim;
const knownCorrections = [
  // Le livret imprimé porte une coquille au p. 34 ; l'app utilise la forme canonique.
  ['Il précède du Père et du Fils', 'Il procède du Père et du Fils'],
  // Mention de locuteur sans deux-points dans le Symbole de Nicée (Goma p. 23).
  ['All We believe in one God', 'We believe in one God']
];

for (const [name, path] of Object.entries(sources)) {
  const raw = await readFile(path, 'utf8');
  // Les textes peuvent chevaucher deux pages et être précédés d'une mention
  // de locuteur. Les numéros de page sont répétés dans l'extraction PDF.
  let cleaned = raw
    .replace(/===== PAGE \d+ =====/g, ' ')
    .replace(/^\s*\d{1,4}\s*$/gm, ' ')
    .replace(speakerLabels, ' ');
  for (const [before, after] of knownCorrections) {
    cleaned = cleaned.replaceAll(before, after);
  }
  corpus[name] = normalize(cleaned);
}

const findings = [];
const seen = new Set();

function walk(node, path) {
  if (!node || typeof node !== 'object') return;

  const structural = /\.(title|subtitle|rubric|conditionalNote|speakerTitle)(\[|$)/.test(path);

  if (!structural && typeof node.fr === 'string' && typeof node.en === 'string') {
    const key = `${node.fr.length}:${node.en.length}:${node.fr.slice(0, 40)}`;
    if (!seen.has(key)) {
      seen.add(key);
      let frSource = node.fr;
      let note;

      // Le livret prescrit explicitement de remplacer « vous/vos » par
      // « nous/nos » quand un diacre ou un laïc prononce l'absolution.
      if (path === 'morning.sections[1].items[2].layLeaderVariant') {
        frSource = frSource.replaceAll('nous', 'vous').replaceAll('nos péchés', 'vos péchés');
        note = 'FR : substitution « nous » prescrite par le livre.';
      }

      const fr = normalize(frSource);
      const en = normalize(node.en);
      const match = (text) => text.includes(fr) || text.includes(en);
      const matched = Object.entries(corpus).filter(([, text]) => match(text)).map(([name]) => name);
      findings.push({
        path,
        fr: node.fr,
        en: node.en,
        note,
        matched,
        frInSources: Object.entries(corpus).filter(([, text]) => text.includes(fr)).map(([name]) => name),
        enInSources: Object.entries(corpus).filter(([, text]) => text.includes(en)).map(([name]) => name)
      });
    }
  }

  for (const [key, value] of Object.entries(node)) {
    if (key === 'source' || key === 'reference') continue;
    if (Array.isArray(value)) {
      value.forEach((entry, index) => walk(entry, `${path}.${key}[${index}]`));
    } else if (value && typeof value === 'object') {
      walk(value, `${path}.${key}`);
    }
  }
}

walk(MORNING_WORSHIP_SERVICE, 'morning');
walk(HOLY_COMMUNION_SERVICE, 'communion');

const unmatched = findings.filter((item) => item.matched.length === 0);
const partial = findings.filter((item) => item.matched.length > 0 && (item.frInSources.length === 0 || item.enInSources.length === 0));

console.log(`Textes FR/EN uniques : ${findings.length}`);
console.log(`Introuvables dans toutes les sources : ${unmatched.length}`);
console.log(`Présents dans une source mais pas dans les deux langues : ${partial.length}`);
for (const item of unmatched) {
  console.log(`- ${item.path}\n  FR: ${item.fr.slice(0, 110)}...\n  EN: ${item.en.slice(0, 110)}...`);
}

await import('node:fs/promises').then(({ writeFile }) => writeFile(
  `${temp}/canonical-audit.json`,
  JSON.stringify({ findings, unmatched, partial }, null, 2),
  'utf8'
));
console.log(`\nRapport détaillé : ${temp}/canonical-audit.json`);
