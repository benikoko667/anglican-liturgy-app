/**
 * Smoke test — Anglican Liturgy App
 * Objectif : détecter les régressions de données et de rendu
 * (ex. le bloc de la Sainte Cène qui vidait la vue entière).
 *
 * Usage : npm test  (ou node --test tests/)
 */

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

import { MORNING_WORSHIP_SERVICE } from '../js/data/morning-worship.js';
import { HOLY_COMMUNION_SERVICE } from '../js/data/holy-communion.js';
import { DAILY_OFFICES } from '../js/data/daily-offices.js';
import { MARRIAGE_RITE_DATA } from '../js/data/marriage-rite.js';
import { CANONICAL_PRAYERS } from '../js/data/canonical-prayers.js';
import { LECTIONARY_READINGS, AFRICAN_COMMEMORATIONS, getLectionaryReading } from '../js/data/calendar-data.js';
import { LiturgicalEngine } from '../js/liturgical-engine.js';
import { UIRenderer, contrastText } from '../js/ui-renderer.js';

const LANGUAGES = ['fr', 'en', 'sw'];

// ---------- Environnement DOM minimal pour les tests de rendu ----------
const noop = () => {};
const styleStub = new Proxy({}, { get: () => noop });
globalThis.localStorage = { getItem: () => null, setItem: noop, removeItem: noop };
globalThis.document = new Proxy({
  documentElement: { style: styleStub, setAttribute: noop },
  querySelectorAll: () => [],
  getElementById: () => null
}, {
  get: (target, key) => (key in target ? target[key] : noop)
});

// ---------- Utilitaires ----------
function walk(value, path, visitor) {
  if (Array.isArray(value)) {
    value.forEach((item, i) => walk(item, `${path}[${i}]`, visitor));
  } else if (value && typeof value === 'object') {
    visitor(value, path);
    for (const [key, child] of Object.entries(value)) {
      walk(child, `${path}.${key}`, visitor);
    }
  }
}

// ---------- Tests de données ----------
test('tous les textes localisés contiennent fr, en et sw', () => {
  const datasets = {
    MORNING_WORSHIP_SERVICE,
    HOLY_COMMUNION_SERVICE,
    DAILY_OFFICES,
    MARRIAGE_RITE_DATA,
    LECTIONARY_READINGS,
    AFRICAN_COMMEMORATIONS
  };

  const problems = [];
  for (const [name, data] of Object.entries(datasets)) {
    walk(data, name, (obj, path) => {
      const present = LANGUAGES.filter(lang => lang in obj);
      if (present.length > 0 && present.length < 3) {
        problems.push(`${path} → langues manquantes : ${LANGUAGES.filter(l => !present.includes(l)).join(', ')}`);
      }
    });
  }

  assert.deepEqual(problems, [], `Textes localisés incomplets :\n${problems.join('\n')}`);
});

test('chaque bloc de culte est rendable (structure content/dialogue valide)', () => {
  for (const [name, service] of Object.entries({
    MORNING_WORSHIP_SERVICE,
    HOLY_COMMUNION_SERVICE
  })) {
    service.sections.forEach((section, sIndex) => {
      (section.items || []).forEach((item, iIndex) => {
        const path = `${name} > ${section.id} > item ${iIndex}`;
        const isSpecial = item.isAbsolution || item.priestVariant || item.dialogue;
        assert.ok(
          isSpecial || (item.content && LANGUAGES.every(lang => typeof item.content[lang] === 'string' && item.content[lang].length > 0)),
          `${path} : content.{fr,en,sw} manquant`
        );
      });
    });
  }
});

test('le bloc final de la Sainte Cène possède bien content.{fr,en,sw}', () => {
  const lastSection = HOLY_COMMUNION_SERVICE.sections.at(-1);
  const lastItem = lastSection.items.at(-1);
  assert.equal(lastSection.id, 'hc_thanksgiving_blessing');
  assert.ok(lastItem.content, 'Le dernier item doit avoir un objet content');
  for (const lang of LANGUAGES) {
    assert.ok(lastItem.content[lang]?.length > 0, `content.${lang} manquant`);
  }
});

// ---------- Tests de rendu ----------
function makeDayInfo(date) {
  return LiturgicalEngine.getLiturgicalDayInfo(date);
}

const renderCases = [
  { name: 'Accueil', render: (c, s, d) => UIRenderer.renderHome(c, s, d) },
  { name: 'Calendrier', render: (c, s, d) => UIRenderer.renderCalendar(c, s, d) },
  { name: 'Prières quotidiennes', render: (c, s, d) => UIRenderer.renderDailyOffices(c, s, d) },
  { name: 'Mariage', render: (c, s, d) => UIRenderer.renderMarriageRite(c, s) }
];

for (const serviceId of ['morning_worship', 'holy_communion']) {
  const service = serviceId === 'holy_communion' ? HOLY_COMMUNION_SERVICE : MORNING_WORSHIP_SERVICE;
  renderCases.push({
    name: `Culte ${serviceId} — continu`,
    render: (c, s, d) => UIRenderer.renderServiceViewer(c, s, d)
  });
  service.sections.forEach((section, index) => {
    renderCases.push({
      name: `Culte ${serviceId} — étape ${index + 1}`,
      render: (c, s, d) => UIRenderer.renderServiceViewer(c, s, d)
    });
  });
}

test('toutes les vues se rendent sans erreur dans les 3 langues et les 2 rôles', () => {
  const errors = [];
  for (const language of LANGUAGES) {
    for (const role of ['priest', 'congregation']) {
      for (const testCase of renderCases) {
        for (const serviceMode of ['stepper', 'continuous']) {
          const stepMatch = testCase.name.match(/étape (\d+)/);
          const state = {
            language,
            role,
            activeServiceId: testCase.name.includes('holy_communion') ? 'holy_communion' : 'morning_worship',
            serviceMode,
            activeStepIndex: stepMatch ? Number(stepMatch[1]) - 1 : 0
          };
          const container = { innerHTML: '' };
          try {
            testCase.render(container, state, makeDayInfo(new Date(2026, 10, 23)));
            if (!container.innerHTML || container.innerHTML.length < 100) {
              errors.push(`${testCase.name} [${language}/${role}/${serviceMode}] : rendu vide`);
            }
            if (container.innerHTML.includes('undefined')) {
              errors.push(`${testCase.name} [${language}/${role}/${serviceMode}] : contenu "undefined"`);
            }
          } catch (error) {
            errors.push(`${testCase.name} [${language}/${role}/${serviceMode}] : ${error.message}`);
          }
        }
      }
    }
  }
  assert.deepEqual(errors, [], `Erreurs de rendu :\n${errors.join('\n')}`);
});

test("l'initialisation applique l'état sauvegardé avant le premier rendu", async () => {
  const source = await readFile(new URL('../js/app.js', import.meta.url), 'utf8');
  const initBody = source.slice(source.indexOf('init() {'), source.indexOf('registerServiceWorker() {'));
  assert.match(initBody, /this\.onStateChange\(appState\.getState\(\)\)/);
  assert.match(source, /setAttribute\('lang', state\.language\)/);
});

test('les noms saisis dans le rite de mariage sont échappés', async () => {
  const { escapeHtml } = await import('../js/app.js');
  assert.equal(escapeHtml('<script>alert(1)</script>'), '&lt;script&gt;alert(1)&lt;/script&gt;');
  assert.equal(escapeHtml('A & B "C"'), 'A &amp; B &quot;C&quot;');
});

test('Bootstrap (inutilisé) a été retiré et l’icône Mariage existe', async () => {
  const html = await readFile(new URL('../index.html', import.meta.url), 'utf8');
  assert.doesNotMatch(html, /bootstrap/i);
  assert.match(html, /fa-ring/);
});

test('un changement de thème ou de police ne déclenche pas de re-rendu', async () => {
  const { AnglicanApp } = await import('../js/app.js');
  const app = Object.create(AnglicanApp.prototype);
  const base = {
    theme: 'light', fontSize: 'normal', language: 'fr', role: 'congregation',
    currentView: 'home', activeServiceId: null, activeStepIndex: 0,
    serviceMode: 'stepper', simulatedDate: null
  };

  assert.equal(app.contentStateChanged(base, { ...base, theme: 'dark' }), false);
  assert.equal(app.contentStateChanged(base, { ...base, fontSize: 'xlarge' }), false);
  assert.equal(app.contentStateChanged(base, { ...base, language: 'en' }), true);
  assert.equal(app.contentStateChanged(base, { ...base, role: 'priest' }), true);
  assert.equal(app.contentStateChanged(base, { ...base, currentView: 'calendar' }), true);
  assert.equal(app.contentStateChanged(base, { ...base, activeStepIndex: 3 }), true);
});

test('le formulaire de mariage et le rite compilé survivent à un re-rendu', async () => {
  const { AnglicanApp } = await import('../js/app.js');
  const originalDocument = globalThis.document;
  const input = (id, value, type = 'text', name = '', checked = false) => ({ id, value, type, name, checked });
  const inputs = [
    input('groom-name', 'Pierre'),
    input('bride-name', 'Marie'),
    input('vows', 'autonomous_reading', 'radio', 'vows_format', true),
    input('symbol', 'customary_symbol', 'radio', 'symbol_type', true)
  ];
  const form = { querySelectorAll: () => inputs };
  const output = { innerHTML: '<p>Rite compilé</p>', style: { display: 'block' } };

  globalThis.document = {
    getElementById: (id) => ({
      'marriage-compiler-form': form,
      'compiled-marriage-output': output
    }[id] || null)
  };

  try {
    const app = Object.create(AnglicanApp.prototype);
    const snapshot = app.captureMarriageFormState();
    assert.equal(snapshot.fields['groom-name'], 'Pierre');
    assert.equal(snapshot.checked['vows_format:autonomous_reading'], true);

    // Simulation d'un re-rendu qui détruit les valeurs.
    inputs[0].value = '';
    inputs[2].checked = false;
    output.innerHTML = '';

    app.restoreMarriageFormState(snapshot);
    assert.equal(inputs[0].value, 'Pierre');
    assert.equal(inputs[2].checked, true);
    assert.equal(output.innerHTML, '<p>Rite compilé</p>');
    assert.equal(output.style.display, 'block');
  } finally {
    globalThis.document = originalDocument;
  }
});

test('le scroll n’est remonté que lors d’un vrai changement de vue', async () => {
  const source = await readFile(new URL('../js/app.js', import.meta.url), 'utf8');
  assert.match(source, /this\.render\(\{ resetScroll: viewChanged, focusView: viewChanged && !!previous \}\)/);
  assert.match(source, /top: resetScroll \? 0 : scrollY/);
});

test('un clic hors contrôle ne doit pas empêcher la soumission du rite de mariage', async () => {
  const source = await readFile(new URL('../js/app.js', import.meta.url), 'utf8');
  // body[data-role] est un hook CSS : le délégateur de clic ne doit jamais le traiter comme contrôle.
  assert.match(source, /if \(!target \|\| target === document\.body\) return;/);

  const { AnglicanApp } = await import('../js/app.js');
  const originalDocument = globalThis.document;
  const listeners = {};
  const form = {
    id: 'marriage-compiler-form',
    querySelectorAll: () => []
  };
  const output = { innerHTML: '', style: { display: 'none' }, scrollIntoView() {} };
  const btn = { type: 'submit', className: 'compile-marriage-btn' };
  globalThis.document = {
    body: { dataset: { role: 'congregation' }, setAttribute() {}, className: '' },
    documentElement: { setAttribute() {}, lang: 'fr', style: {} },
    getElementById: (id) => ({ 'marriage-compiler-form': form, 'compiled-marriage-output': output }[id] || null),
    querySelector: (sel) => (sel === '.compile-marriage-btn' ? btn : null),
    querySelectorAll: () => [],
    addEventListener(type, fn) { (listeners[type] ||= []).push(fn); }
  };

  try {
    const app = Object.create(AnglicanApp.prototype);
    app.compileMarriageRite = () => { output.innerHTML = '<div>ok</div>'; output.style.display = 'block'; };
    app.attachEventListeners();

    // Clic sur le bouton de compilation : le body[data-role] ne doit pas preventDefault.
    let prevented = false;
    const clickEvent = {
      target: { closest(sel) { return sel.includes('[data-role]') ? globalThis.document.body : null; } },
      preventDefault() { prevented = true; }
    };
    (listeners.click || []).forEach(fn => fn(clickEvent));
    assert.equal(prevented, false);

    // La soumission du formulaire doit compiler le rite.
    const submitEvent = { target: form, preventDefault() { this.prevented = true; } };
    (listeners.submit || []).forEach(fn => fn(submitEvent));
    assert.equal(submitEvent.prevented, true);
    assert.equal(output.style.display, 'block');
  } finally {
    globalThis.document = originalDocument;
  }
});

test('les pastilles de couleur choisissent un texte contrasté', () => {
  assert.equal(contrastText('#D4AF37'), '#111827'); // or canonique
  assert.equal(contrastText('#2E7D32'), '#FFFFFF'); // vert
  assert.equal(contrastText('#6A1B9A'), '#FFFFFF'); // violet
  assert.equal(contrastText('#C62828'), '#FFFFFF'); // rouge
});

test('l’interface respecte les règles d’accessibilité minimales', async () => {
  const html = await readFile(new URL('../index.html', import.meta.url), 'utf8');
  const components = await readFile(new URL('../css/components.css', import.meta.url), 'utf8');
  const design = await readFile(new URL('../css/design-system.css', import.meta.url), 'utf8');
  const app = await readFile(new URL('../js/app.js', import.meta.url), 'utf8');

  // Sémantique des sélecteurs radio
  assert.match(html, /role="radiogroup"/);
  assert.match(html, /role="radio" aria-checked="true"/);
  assert.doesNotMatch(html, /<main[^>]*aria-live/);
  assert.match(html, /id="app-live-region"[^>]*aria-live="polite"/);
  assert.match(app, /setAttribute\('aria-checked', String\(active\)\)/);
  assert.match(app, /announceStateChange/);

  // Cibles tactiles >= 44 px
  for (const selector of ['.lang-btn', '.icon-btn', '.role-option', '.viewer-mode-btn', '.stepper-step-btn']) {
    const rule = components.slice(components.indexOf(`${selector} {`));
    assert.match(rule.slice(0, 400), /min-height:\s*44px/);
  }

  // Contraste du texte secondaire et du or en texte
  assert.match(design, /--text-light:\s*#64748B/);
  assert.match(design, /--color-gold-text:\s*#8A6D1F/);
  assert.match(components, /\.bottom-nav-item\.active[\s\S]{0,120}var\(--color-gold-text\)/);
});

test('la mise en page mobile est statique, sans zoom automatique ni débordement', async () => {
  const html = await readFile(new URL('../index.html', import.meta.url), 'utf8');
  const design = await readFile(new URL('../css/design-system.css', import.meta.url), 'utf8');
  const responsive = await readFile(new URL('../css/responsive.css', import.meta.url), 'utf8');

  // Viewport natif : largeur de l'appareil, zoom utilisateur conservé, encoches gérées.
  assert.match(html, /name="viewport"/);
  assert.match(html, /width=device-width/);
  assert.match(html, /initial-scale=1(?:\.0)?/);
  assert.match(html, /user-scalable=yes/);
  assert.match(html, /viewport-fit=cover/);

  // Le WebView Android ne doit pas gonfler le texte de son propre chef.
  assert.match(design, /-webkit-text-size-adjust:\s*100%/);
  assert.match(design, /text-size-adjust:\s*100%/);
  assert.match(design, /overflow-x:\s*clip/);

  // Zones tactiles : aucune réduction sous 44 px sur mobile.
  assert.doesNotMatch(responsive, /min-height:\s*(?:2[0-9]|3[0-9])px/);

  // Encoches et barre gestuelle prises en compte.
  assert.match(responsive, /env\(safe-area-inset-bottom/);
  assert.match(responsive, /env\(safe-area-inset-top/);

  // L'en-tête se réorganise en deux rangées au lieu de déborder.
  assert.match(responsive, /grid-template-areas:\s*[\s\S]{0,120}"brand lang"[\s\S]{0,80}"tools tools"/);
});

// ---------- Tests du lectionnaire triennal (Partie 10) ----------
test('le lectionnaire propose des évangiles distincts pour A, B et C dans chaque saison', () => {
  const seasons = ['HATUA', 'KUJA', 'KUZALIWA', 'KUFUNGA', 'PASAKA', 'PENTEKOTE', 'TRINITE'];
  for (const season of seasons) {
    const refs = ['A', 'B', 'C'].map(cycle =>
      getLectionaryReading({ yearCycle: cycle, seasonCode: season }).gospel.ref
    );
    assert.equal(new Set(refs).size, 3, `Évangile identique pour ${season} : ${refs.join(' / ')}`);
  }
});

test('chaque lecture du lectionnaire est complète en français, anglais et swahili', () => {
  const fields = ['ot', 'psalm', 'epistle', 'gospel', 'verseOfDay'];
  const problems = [];
  for (const [cycle, seasons] of Object.entries(LECTIONARY_READINGS.cycles)) {
    for (const [season, reading] of Object.entries(seasons)) {
      for (const field of fields) {
        const value = reading[field];
        if (!value?.ref) problems.push(`${cycle}/${season}/${field}.ref manquant`);
        for (const lang of LANGUAGES) {
          if (typeof value?.[lang] !== 'string' || value[lang].length === 0) {
            problems.push(`${cycle}/${season}/${field}.${lang} manquant`);
          }
        }
      }
    }
  }
  assert.deepEqual(problems, [], `Lectures incomplètes :\n${problems.join('\n')}`);
});

test('le sélecteur respecte le cycle, la saison et applique un repli sûr', () => {
  const yearA = getLectionaryReading({ yearCycle: 'A', seasonCode: 'HATUA' });
  const yearC = getLectionaryReading({ yearCycle: 'C', seasonCode: 'HATUA' });
  assert.notEqual(yearA.gospel.ref, yearC.gospel.ref);

  // L'Épiphanie (ONYESHO) réutilise les lectures de Noël.
  assert.equal(
    getLectionaryReading({ yearCycle: 'B', seasonCode: 'ONYESHO' }).ot.ref,
    getLectionaryReading({ yearCycle: 'B', seasonCode: 'KUZALIWA' }).ot.ref
  );

  // Cycle ou saison inconnu : repli sur A / temps ordinaire, jamais undefined.
  const fallback = getLectionaryReading({ yearCycle: 'Z', seasonCode: 'INCONNU' });
  assert.equal(fallback.gospel.ref, yearA.gospel.ref);
});

test('l’accueil et le calendrier affichent les lectures du cycle courant sans undefined', () => {
  const cases = [
    { date: new Date(2026, 8, 20), cycle: 'A' },
    { date: new Date(2027, 8, 19), cycle: 'B' },
    { date: new Date(2028, 8, 17), cycle: 'C' }
  ];

  for (const { date, cycle } of cases) {
    const dayInfo = makeDayInfo(date);
    assert.equal(dayInfo.yearCycle, cycle, `Cycle attendu ${cycle} pour ${date}`);
    const reading = getLectionaryReading(dayInfo);
    const state = { language: 'fr', role: 'congregation' };

    const home = { innerHTML: '' };
    UIRenderer.renderHome(home, state, dayInfo);
    assert.ok(home.innerHTML.includes(reading.verseOfDay.ref), `Accueil ${cycle} : verset du jour absent`);
    assert.doesNotMatch(home.innerHTML, /undefined/, `Accueil ${cycle}`);

    const calendar = { innerHTML: '' };
    UIRenderer.renderCalendar(calendar, state, dayInfo);
    for (const ref of [reading.ot.ref, reading.psalm.ref, reading.epistle.ref, reading.gospel.ref]) {
      assert.ok(calendar.innerHTML.includes(ref), `Calendrier ${cycle} : ${ref} absent`);
    }
    assert.doesNotMatch(calendar.innerHTML, /undefined/, `Calendrier ${cycle}`);
  }
});

// ---------- Calendrier : toutes les saisons et leurs dates ----------
test('les repères de l’année liturgique couvrent toutes les saisons, dans l’ordre', () => {
  const anchors = LiturgicalEngine.getLiturgicalYearAnchors(new Date(2026, 11, 9));
  assert.equal(anchors.startYear, 2026);
  assert.equal(anchors.endYear, 2027);

  const seasons = new Set(anchors.items.map(item => item.seasonCode));
  for (const season of ['KUJA', 'KUZALIWA', 'ONYESHO', 'HATUA', 'KUFUNGA', 'PASAKA', 'PENTEKOTE', 'TRINITE']) {
    assert.ok(seasons.has(season), `Saison absente du calendrier : ${season}`);
  }

  // Dates calculées, jamais codées en dur : Pâques 2027 = 28 mars.
  const easter = anchors.items.find(item => item.key === 'easter');
  assert.equal(easter.date.toDateString(), new Date(2027, 2, 28).toDateString());

  for (let i = 1; i < anchors.items.length; i += 1) {
    assert.ok(anchors.items[i].date > anchors.items[i - 1].date, `Repère hors ordre : ${anchors.items[i].key}`);
  }

  for (const item of anchors.items) {
    for (const lang of LANGUAGES) {
      assert.ok(item.name[lang] && item.name[lang].length > 0, `${item.key}.name.${lang} manquant`);
    }
  }
});

test('le calendrier affiche les dates des fêtes et permet de simuler chaque saison', () => {
  const dayInfo = makeDayInfo(new Date(2026, 11, 9));
  const state = { language: 'fr', role: 'congregation' };
  const anchors = LiturgicalEngine.getLiturgicalYearAnchors(dayInfo.date);
  const calendar = { innerHTML: '' };
  UIRenderer.renderCalendar(calendar, state, dayInfo);

  for (const item of anchors.items) {
    const key = [
      item.date.getFullYear(),
      String(item.date.getMonth() + 1).padStart(2, '0'),
      String(item.date.getDate()).padStart(2, '0')
    ].join('-');
    assert.ok(calendar.innerHTML.includes(`data-date="${key}"`), `Date absente : ${item.key}`);
    assert.ok(calendar.innerHTML.includes(item.name.fr), `Nom absent : ${item.key}`);
  }

  // La date est écrite en toutes lettres, pas seulement « jour / mois ».
  assert.match(calendar.innerHTML, /29 novembre 2026/);
  assert.doesNotMatch(calendar.innerHTML, /undefined/);

  // En mode aperçu, un bouton ramène à la date du jour.
  const preview = { innerHTML: '' };
  UIRenderer.renderCalendar(preview, { ...state, simulatedDate: '2026-12-25' }, dayInfo);
  assert.match(preview.innerHTML, /data-date=""/);
});

// ---------- Configuration initiale du rôle ----------
test('la configuration initiale demande le rôle, puis la barre de rôle est masquée', async () => {
  const html = await readFile(new URL('../index.html', import.meta.url), 'utf8');
  const css = await readFile(new URL('../css/components.css', import.meta.url), 'utf8');
  const app = await readFile(new URL('../js/app.js', import.meta.url), 'utf8');
  const state = await readFile(new URL('../js/state.js', import.meta.url), 'utf8');

  // Le choix reste accessible après coup depuis l'en-tête.
  assert.match(html, /data-action="open-setup"/);
  // La fenêtre est créée par l'application et propose les deux rôles.
  assert.match(app, /initSetupOverlay\(\)/);
  assert.match(app, /data-onboard-role/);
  assert.match(app, /completeSetup\(/);
  // La préférence est persistée.
  assert.match(state, /onboarded/);
  assert.match(state, /onboarded: this\.state\.onboarded/);
  // Une fois configurée, la barre de rôle permanente disparaît.
  assert.match(css, /body\.onboarded\s+\.role-bar-container\s*\{[^}]*display:\s*none/s);
});

// ---------- Icônes Font Awesome ----------
test('toutes les icônes de l’interface utilisent Font Awesome', async () => {
  const uiFiles = ['index.html', 'js/ui-renderer.js', 'js/app.js'];
  // Emojis, flèches, coches, pastilles et caractères de variation Unicode.
  const legacyGlyph = /[\u2022\u25CF\u2713\u2190-\u21FF\u2600-\u27BF\u{1F000}-\u{1FAFF}\uFE0F]/u;
  const sources = {};

  for (const file of uiFiles) {
    const source = await readFile(new URL(`../${file}`, import.meta.url), 'utf8');
    sources[file] = source;
    const found = source.match(legacyGlyph);
    assert.equal(found, null, `${file} contient encore un glyphe d’icône non Font Awesome : ${found && found[0]}`);
    assert.match(source, /fa-solid/, `${file} doit déclarer des icônes Font Awesome`);
  }

  // Aucune balise d'icône ne doit être annoncée aux lecteurs d'écran.
  for (const [file, source] of Object.entries(sources)) {
    for (const tag of source.match(/<i\b[^>]*>/g) || []) {
      assert.match(tag, /aria-hidden="true"/, `${file} : icône sans aria-hidden : ${tag}`);
      assert.match(tag, /class="[^"]*fa-solid/, `${file} : icône sans fa-solid : ${tag}`);
    }
  }

  const all = Object.values(sources).join('\n');
  for (const icon of [
    'fa-cross', 'fa-church', 'fa-calendar-days', 'fa-book-open', 'fa-wine-glass',
    'fa-hands-praying', 'fa-sun', 'fa-moon', 'fa-scroll', 'fa-flag',
    'fa-arrow-left', 'fa-arrow-right', 'fa-check', 'fa-ring', 'fa-shirt',
    'fa-circle', 'fa-person', 'fa-person-praying', 'fa-chair', 'fa-minus', 'fa-plus'
  ]) {
    assert.ok(all.includes(icon), `Icône Font Awesome absente : ${icon}`);
  }
});

// ---------- Politique de traduction ----------
test('les prières canoniques viennent du livre diocésain, pas du swahili', () => {
  const morning = JSON.stringify(MORNING_WORSHIP_SERVICE);
  const communion = JSON.stringify(HOLY_COMMUNION_SERVICE);
  const offices = JSON.stringify(DAILY_OFFICES);

  // Formes exactes du « Culte Bilingue 2022 » : aucune réécriture à partir du SW.
  const anchors = {
    [morning]: [
      'Frères et sœurs bien-aimés, nous voici rassemblés en présence du Dieu tout-puissant',
      'If we say we have no sin we deceive ourselves',
      'Dieu de miséricorde, nous confessons que nous avons péché contre toi',
      'Eternal Father, God of our ancestors',
      'Que le Dieu tout-puissant vous fasse miséricorde',
      'May the Father of all mercies cleanse you from your sins',
      'Je crois en Dieu, le Père tout-puissant, créateur du ciel et de la terre',
      'I believe in God, the Father almighty, creator of heaven and earth',
      'Gloire à Dieu au plus haut des cieux et paix sur la terre aux hommes qu’il aime',
      'Notre Père qui es aux cieux, que ton Nom soit sanctifié'
    ],
    [communion]: [
      'Nous croyons en un seul Dieu, le Père tout-puissant',
      'We believe in one God, the Father, the almighty'
    ],
    [offices]: [
      'Dieu de miséricorde, nous confessons que nous avons péché contre toi',
      'Eternal Father, God of our ancestors'
    ]
  };

  for (const [source, phrases] of Object.entries(anchors)) {
    for (const phrase of phrases) {
      assert.ok(source.includes(phrase), `Forme canonique absente : ${phrase}`);
    }
  }

  // Les anciennes reformulations ne doivent plus réapparaître.
  for (const stale of [
    'Approchons-nous donc avec un cœur sincère',
    'Dieu tout-puissant, Père très miséricordieux, nous nous sommes égarés',
    'I believe in God the Father Almighty',
    'Seigneur notre Dieu, nous venons devant toi en ce commencement de jour'
  ]) {
    assert.doesNotMatch(morning + communion + offices, new RegExp(stale.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')));
  }
});

test('le module canonique est traçable et ne contient aucune traduction depuis le swahili', () => {
  for (const [name, prayer] of Object.entries(CANONICAL_PRAYERS)) {
    assert.match(prayer.source, /Culte Bilingue/, `${name} : source du livre absente`);
    assert.ok(prayer.reference, `${name} : référence de page absente`);
    assert.equal(prayer.sw, undefined, `${name} : le module canonique ne doit pas contenir de swahili`);
    for (const lang of ['fr', 'en']) {
      assert.ok(prayer[lang] && prayer[lang].length > 40, `${name}.${lang} manquant`);
      assert.ok(!prayer[lang].includes('sw:'), `${name}.${lang} contient du swahili`);
    }
    assert.notEqual(prayer.fr, prayer.en, `${name} : FR et EN ne doivent pas être harmonisés`);
  }
});

test('les brouillons du lectionnaire restent identifiés comme provisoires', async () => {
  for (const seasons of Object.values(LECTIONARY_READINGS.cycles)) {
    for (const reading of Object.values(seasons)) {
      for (const field of ['ot', 'psalm', 'epistle', 'gospel', 'verseOfDay']) {
        assert.equal(
          reading[field].provenance,
          'provisoire',
          `${field} doit rester identifié comme provisoire avant les livres v2`
        );
      }
    }
  }

  const policy = await readFile(new URL('../docs/TRANSLATION_POLICY.md', import.meta.url), 'utf8');
  assert.match(policy, /mot à mot/);
  assert.match(policy, /provisoire/);
  assert.match(policy, /Culte Bilingue/);
  assert.match(policy, /canonical-prayers\.js/);
  assert.match(policy, /swahili/);
});

// ---------- Suivi de la date de l'appareil ----------
test('l’application recalcule la liturgie quand la date de l’appareil change', async () => {
  const { AnglicanApp } = await import('../js/app.js');
  const { appState } = await import('../js/state.js');
  const app = Object.create(AnglicanApp.prototype);

  assert.equal(app.localDateKey(new Date(2026, 0, 5, 23, 30)), '2026-01-05');

  const originalState = { ...appState.getState() };
  let renders = 0;
  app.render = () => { renders += 1; };
  app.announceDateChange = () => {};
  app.todayKey = '2000-01-01';

  try {
    appState.set({ simulatedDate: null });
    assert.equal(app.checkDeviceDate(), true);
    assert.equal(renders, 1, 'un nouveau jour doit déclencher un rendu');
    assert.equal(app.todayKey, app.localDateKey(new Date()));

    assert.equal(app.checkDeviceDate(), false, 'le même jour ne déclenche rien');
    assert.equal(renders, 1);

    // Une simulation depuis le calendrier ne doit pas être écrasée à minuit.
    appState.set({ simulatedDate: '2026-09-20' });
    app.todayKey = '2000-01-01';
    assert.equal(app.checkDeviceDate(), true);
    assert.equal(renders, 1);
  } finally {
    appState.set(originalState);
  }
});

test('le suivi de date est actif au démarrage et couvre minuit + retour d’onglet', async () => {
  const source = await readFile(new URL('../js/app.js', import.meta.url), 'utf8');
  assert.match(source, /this\.watchDeviceDate\(\)/);
  assert.match(source, /visibilitychange/);
  assert.match(source, /window\.addEventListener\('focus'/);
  assert.match(source, /setTimeout\(\(\) => \{[\s\S]*checkDeviceDate/);
  assert.match(source, /getCurrentDate\(\)[\s\S]*simulatedDate[\s\S]*new Date\(\)/);
});

// ---------- Tests du routage et de l'historique (Partie 11) ----------
test('les liens profonds sont analysés et reconstruits sans perte', async () => {
  const { parseRoute, buildRoute } = await import('../js/app.js');
  const route = parseRoute('#view=service_viewer&service=holy_communion&step=4&date=2026-09-20');
  assert.deepEqual(route, {
    currentView: 'service_viewer',
    activeServiceId: 'holy_communion',
    activeStepIndex: 4,
    simulatedDate: '2026-09-20'
  });
  assert.equal(
    buildRoute({ ...route, theme: 'dark' }),
    '#view=service_viewer&service=holy_communion&step=4&date=2026-09-20'
  );

  // Vues inconnues et valeurs invalides : ignorées (pas d'état arbitraire).
  assert.deepEqual(parseRoute('#view=inconnu&service=%3Cscript%3E&step=-2&date=nope'), {});
  assert.equal(buildRoute({ currentView: 'inconnu', activeServiceId: null, activeStepIndex: 0 }), '#view=home');
});

test('l’historique n’enregistre que les changements de vue ou d’étape', async () => {
  const { AnglicanApp } = await import('../js/app.js');
  const pushes = [];
  const originalWindow = globalThis.window;
  globalThis.window = {
    location: { hash: '#view=home', pathname: '/index.html', search: '' },
    history: { pushState: (...args) => pushes.push(args) }
  };

  try {
    const app = Object.create(AnglicanApp.prototype);
    const base = { currentView: 'home', activeServiceId: null, activeStepIndex: 0, simulatedDate: null };

    app.syncUrl({ ...base, theme: 'light' }, { ...base, theme: 'dark' });
    assert.equal(pushes.length, 0, 'un changement de thème ne crée pas d’entrée');

    app.syncUrl(base, { ...base, currentView: 'calendar' });
    assert.equal(pushes.length, 1);
    assert.equal(pushes[0][2], '/index.html#view=calendar');

    app.syncUrl(
      { ...base, currentView: 'calendar' },
      { ...base, currentView: 'service_viewer', activeServiceId: 'morning_worship' }
    );
    assert.equal(pushes.length, 2);
    assert.match(pushes[1][2], /service=morning_worship/);
  } finally {
    globalThis.window = originalWindow;
  }
});

test('un lien profond est ouvert au démarrage et le retour restaure la vue', async () => {
  const { AnglicanApp } = await import('../js/app.js');
  const { appState } = await import('../js/state.js');
  const originalWindow = globalThis.window;
  const originalState = { ...appState.getState() };
  const listeners = {};

  try {
    globalThis.window = {
      location: { hash: '#view=calendar&date=2026-09-20' },
      addEventListener: (type, fn) => { listeners[type] = fn; },
      history: { pushState: () => {} }
    };

    const app = Object.create(AnglicanApp.prototype);
    app.initRouter();
    assert.equal(appState.getState().currentView, 'calendar');
    assert.equal(appState.getState().simulatedDate, '2026-09-20');

    // L'utilisateur va à l'accueil, puis appuie sur le bouton retour Android.
    appState.set({ currentView: 'home' });
    globalThis.window.location.hash = '#view=calendar&date=2026-09-20';
    assert.equal(typeof listeners.popstate, 'function');
    listeners.popstate();
    assert.equal(appState.getState().currentView, 'calendar');
    assert.equal(typeof listeners.hashchange, 'function');
  } finally {
    appState.set(originalState);
    globalThis.window = originalWindow;
  }
});

test('le cache PWA est versionné et livrable (mise à jour possible)', async () => {
  const sw = await readFile(new URL('../sw.js', import.meta.url), 'utf8');
  const app = await readFile(new URL('../js/app.js', import.meta.url), 'utf8');

  assert.match(sw, /APP_VERSION\s*=\s*'v\d+'/);
  assert.match(sw, /CACHE_NAME\s*=\s*`anglican-liturgy-\$\{APP_VERSION\}`/);
  assert.match(sw, /'\.\/js\/data\/canonical-prayers\.js'/);
  assert.match(sw, /request\.mode === 'navigate'[\s\S]*networkFirst/);
  assert.match(sw, /isSameOrigin \|\| request\.mode === 'navigate'[\s\S]*networkFirst/);
  assert.match(sw, /staleWhileRevalidate/);
  assert.doesNotMatch(sw, /async function cacheFirst/);
  assert.match(sw, /type === 'SKIP_WAITING'/);
  assert.match(app, /registration\.addEventListener\('updatefound'/);
  assert.match(app, /showUpdateBanner/);
});

test('la configuration Android Capacitor est prête pour la 1.0.0', async () => {
  const config = JSON.parse(await readFile(new URL('../capacitor.config.json', import.meta.url), 'utf8'));
  const script = await readFile(new URL('../scripts/prepare-web.mjs', import.meta.url), 'utf8');
  const androidIcons = await readFile(new URL('../scripts/generate-android-icons.ps1', import.meta.url), 'utf8');
  const setup = await readFile(new URL('../docs/ANDROID_SETUP.md', import.meta.url), 'utf8');
  const app = await readFile(new URL('../js/app.js', import.meta.url), 'utf8');
  const gradle = await readFile(new URL('../android/app/build.gradle', import.meta.url), 'utf8');
  const manifest = JSON.parse(await readFile(new URL('../manifest.json', import.meta.url), 'utf8'));
  const pkg = JSON.parse(await readFile(new URL('../package.json', import.meta.url), 'utf8'));

  assert.equal(pkg.version, '1.0.0');
  assert.match(pkg.scripts['android:build'], /assembleDebug/);
  assert.match(pkg.scripts['android:install'], /adb install/);
  assert.match(setup, /sdkmanager/);
  assert.match(gradle, /applicationId "org\.anglican\.goma\.liturgie"/);
  assert.match(gradle, /versionCode 2/);
  assert.match(gradle, /versionName "1\.0\.0"/);
  assert.equal(config.appId, 'org.anglican.goma.liturgie');
  assert.equal(config.appName, 'Liturgie Goma');
  assert.equal(config.webDir, 'www');
  assert.equal(config.zoomEnabled, true);
  assert.equal(config.android?.zoomEnabled, true);
  assert.match(script, /'js'/);
  assert.match(script, /'assets'/);
  assert.match(androidIcons, /ic_launcher_foreground\.png/);
  assert.match(app, /initAndroidBackButton/);
  assert.match(app, /backButton/);
  assert.ok(manifest.icons.every(icon => icon.purpose === 'any maskable'));
});

test('la mise à jour contourne le cache HTTP et est vérifiée régulièrement', async () => {
  const sw = await readFile(new URL('../sw.js', import.meta.url), 'utf8');
  const app = await readFile(new URL('../js/app.js', import.meta.url), 'utf8');

  // Le service worker doit demander le réseau au navigateur, pas son cache HTTP.
  assert.match(sw, /fetch\(event\.request, \{ cache: 'reload' \}\)/);
  assert.match(sw, /type === 'FORCE_UPDATE'/);

  // Le script du SW lui-même ne doit pas être servi depuis le cache HTTP.
  assert.match(app, /register\('\.\/sw\.js', \{[\s\S]*?updateViaCache: 'none'/);
  assert.match(app, /registration\.update\(\)/);
  assert.match(app, /window\.addEventListener\('focus', checkForUpdate\)/);
  assert.match(app, /document\.addEventListener\('visibilitychange'/);
  assert.match(app, /window\.setInterval\(checkForUpdate, 60_000\)/);
});

test('un bouton permet de forcer la mise à jour sur un appareil déjà installé', async () => {
  const html = await readFile(new URL('../index.html', import.meta.url), 'utf8');
  const app = await readFile(new URL('../js/app.js', import.meta.url), 'utf8');

  assert.match(html, /data-action="force-update"/);
  assert.match(html, /class="icon-btn" data-action="force-update"[\s\S]{0,200}fa-solid fa-rotate" aria-hidden="true"/);
  assert.match(app, /case 'force-update':/);
  assert.match(app, /async forceAppUpdate\(\)/);
  assert.match(app, /key\.startsWith\('anglican-liturgy-'\)/);
  assert.match(app, /getRegistrations\(\)/);
  assert.match(app, /registration\.unregister\(\)/);
  assert.match(app, /url\.searchParams\.set\('_app_update'/);
});

test('la page de réinitialisation fonctionne sans le JavaScript de l’application', async () => {
  const reset = await readFile(new URL('../reset-cache.html', import.meta.url), 'utf8');

  assert.match(reset, /<script type="module">/);
  assert.doesNotMatch(reset, /<script[^>]+src=/, 'aucun fichier JS externe');
  assert.match(reset, /caches\.keys\(\)/);
  assert.match(reset, /key\.startsWith\('anglican-liturgy-'\)/);
  assert.match(reset, /navigator\.serviceWorker\.getRegistrations\(\)/);
  assert.match(reset, /registration\.unregister\(\)/);
  assert.match(reset, /new URL\('\.\/index\.html', window\.location\.href\)/);
  assert.match(reset, /searchParams\.set\('_app_update'/);
});

// ---------- Test du moteur liturgique ----------
test('le moteur liturgique calcule les dates canoniques', () => {
  const easter = LiturgicalEngine.getEasterDate(2026);
  assert.ok(easter instanceof Date, 'getEasterDate doit renvoyer une Date');
  assert.equal(`${easter.getFullYear()}-${easter.getMonth() + 1}-${easter.getDate()}`, '2026-4-5');

  const info = makeDayInfo(new Date(2026, 4, 31));
  assert.ok(info.seasonCode, 'seasonCode doit être défini');
  assert.ok(info.canonicalColor?.hex, 'canonicalColor.hex doit être défini');
});

test('la Sainte Trinité (31 mai 2026) n’est plus classée en Temps Ordinaire', () => {
  const trinity = makeDayInfo(new Date(2026, 4, 31));
  assert.equal(trinity.seasonCode, 'TRINITE');
  assert.equal(trinity.canonicalColor.code, 'WHITE_GOLD');
  assert.match(trinity.seasonName.fr, /Trinité/);

  // La Pentecôte (24 mai) et sa semaine restent distinctes de la Trinité.
  assert.equal(makeDayInfo(new Date(2026, 4, 24)).seasonCode, 'PENTEKOTE');
  assert.equal(makeDayInfo(new Date(2026, 4, 24)).canonicalColor.code, 'RED');
});

test('l’Épiphanie s’arrête au Baptême du Seigneur (dimanche 11 janvier 2026)', () => {
  assert.equal(makeDayInfo(new Date(2026, 0, 6)).seasonCode, 'ONYESHO');
  assert.equal(makeDayInfo(new Date(2026, 0, 11)).seasonCode, 'KUZALIWA');
  assert.equal(makeDayInfo(new Date(2026, 0, 12)).seasonCode, 'HATUA');
  assert.equal(makeDayInfo(new Date(2026, 1, 10)).seasonCode, 'HATUA'); // avant les Cendres
});

test('la date formatée suit l’heure locale de Goma (pas de décalage UTC)', () => {
  const info = makeDayInfo(new Date(2026, 8, 20, 23, 30));
  assert.equal(info.formattedDateStr, '2026-09-20');
  assert.equal(makeDayInfo(new Date(2026, 0, 3)).formattedDateStr, '2026-01-03');
});

test('le dimanche suivant la Trinité est Hatua 1', () => {
  assert.equal(makeDayInfo(new Date(2026, 5, 7)).stepNumber, 1);
  assert.equal(makeDayInfo(new Date(2026, 5, 14)).stepNumber, 2);
});

// ---------- Logo et identité visuelle ----------
test('le logo officiel sert de favicon, d’icône PWA et d’emblème', async () => {
  const html = await readFile(new URL('../index.html', import.meta.url), 'utf8');
  const manifest = JSON.parse(await readFile(new URL('../manifest.json', import.meta.url), 'utf8'));
  const sw = await readFile(new URL('../sw.js', import.meta.url), 'utf8');

  assert.match(html, /rel="icon"[^>]*href="assets\/icons\/favicon\.png"/);
  assert.match(html, /rel="apple-touch-icon"[^>]*href="assets\/icons\/icon-192\.png"/);
  assert.match(html, /<img src="assets\/icons\/logo%20EAC%20Goma\.png"[^>]*class="header-emblem-logo"/);
  assert.deepEqual(manifest.icons.map(icon => icon.src), [
    './assets/icons/icon-192.png',
    './assets/icons/icon-512.png'
  ]);

  for (const file of ['favicon.png', 'icon-192.png', 'icon-512.png']) {
    assert.ok(sw.includes(`./assets/icons/${file}`), `${file} doit être mis en cache`);
  }

  // Signature PNG + dimensions réelles (favicon 64, PWA 192 et 512).
  for (const [file, size] of [['favicon.png', 64], ['icon-192.png', 192], ['icon-512.png', 512]]) {
    const buffer = await readFile(new URL(`../assets/icons/${file}`, import.meta.url));
    assert.equal(buffer.subarray(0, 8).toString('hex'), '89504e470d0a1a0a', `${file} n’est pas un PNG`);
    assert.equal(buffer.readUInt32BE(16), size);
    assert.equal(buffer.readUInt32BE(20), size);
  }
});

test('le logo de l’en-tête garde la même empreinte que l’ancienne icône', async () => {
  const html = await readFile(new URL('../index.html', import.meta.url), 'utf8');
  const components = await readFile(new URL('../css/components.css', import.meta.url), 'utf8');
  const responsive = await readFile(new URL('../css/responsive.css', import.meta.url), 'utf8');

  assert.match(html, /class="header-emblem-logo"/);

  const emblem = components.match(/\.header-emblem\s*\{[\s\S]*?\}/)[0];
  assert.match(emblem, /width:\s*44px/);
  assert.match(emblem, /height:\s*44px/);
  assert.match(emblem, /padding:\s*6px/, 'le padding doit laisser ~30px pour le logo');

  const logo = components.match(/\.header-emblem-logo\s*\{[\s\S]*?\}/)[0];
  assert.match(logo, /width:\s*100%/);
  assert.match(logo, /height:\s*100%/);
  assert.match(logo, /object-fit:\s*contain/);
  assert.match(logo, /object-position:\s*center/);

  const mobile = responsive.match(/\.header-emblem\s*\{[\s\S]*?\}/)[0];
  assert.match(mobile, /width:\s*36px/);
  assert.doesNotMatch(mobile, /font-size/, 'ancien réglage de police FA à retirer');
});

test('le guide de design recense toutes les variables CSS et les polices', async () => {
  const css = await readFile(new URL('../css/design-system.css', import.meta.url), 'utf8');
  const doc = await readFile(new URL('../docs/DESIGN_TOKENS.md', import.meta.url), 'utf8');

  const variables = new Set(css.match(/--[a-z-]+(?=\s*:)/g) || []);
  assert.ok(variables.size > 20, 'la feuille de design doit contenir les jetons attendus');
  for (const variable of variables) {
    assert.ok(doc.includes(variable), `Variable absente du guide de design : ${variable}`);
  }

  for (const family of ['Inter', 'Merriweather', 'Playfair Display']) {
    assert.ok(doc.includes(family), `Police absente du guide : ${family}`);
  }
  assert.match(doc, /APP_VERSION/);
});
