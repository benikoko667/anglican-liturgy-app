/**
 * Rendu Visuel Dynamique & Composants Interactifs
 * Conformité : Wireframe Section 6 & Maquettes UX Slides 1-13
 */

import { MORNING_WORSHIP_SERVICE } from './data/morning-worship.js';
import { HOLY_COMMUNION_SERVICE } from './data/holy-communion.js';
import { DAILY_OFFICES } from './data/daily-offices.js';
import { MARRIAGE_RITE_DATA } from './data/marriage-rite.js';
import { LiturgicalEngine } from './liturgical-engine.js';
import { getLectionaryReading, AFRICAN_COMMEMORATIONS, SEASON_LABELS, LITURGICAL_COLORS } from './data/calendar-data.js';

/** Choisit un texte noir ou blanc selon la luminance du fond (WCAG AA). */
export function contrastText(hex) {
  const value = hex.replace('#', '');
  const channels = [0, 2, 4].map(i => {
    const v = parseInt(value.slice(i, i + 2), 16) / 255;
    return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  });
  const luminance = 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2];
  return luminance > 0.35 ? '#111827' : '#FFFFFF';
}

/** Lecture sûre d'un texte localisé : une donnée manquante ne vide pas la vue. */
export function getText(value, lang) {
  if (!value) return '';
  if (typeof value === 'string') return value;
  return value[lang] || value.fr || value.en || '';
}

/** Locale Intl valide (le kiswahili de RDC n'est pas toujours reconnu). */
function localeFor(lang) {
  return lang === 'sw' ? 'sw-CD' : lang;
}

/** Clé locale YYYY-MM-DD, sans décalage UTC. */
export function dateKey(date) {
  return [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, '0'),
    String(date.getDate()).padStart(2, '0')
  ].join('-');
}

/** Formate une date liturgique lisible dans la langue courante. */
export function formatFeastDate(date, lang, { withWeekday = false, withYear = true } = {}) {
  const options = { day: 'numeric', month: 'long' };
  if (withWeekday) options.weekday = 'short';
  if (withYear) options.year = 'numeric';
  try {
    return new Intl.DateTimeFormat(localeFor(lang), options).format(date);
  } catch (error) {
    return dateKey(date);
  }
}

export class UIRenderer {
  /**
   * 1. Écran d'Accueil (Wireframe Section 6)
   */
  static renderHome(container, state, dayInfo) {
    const lang = state.language;
    const isPriest = state.role === 'priest';
    const color = dayInfo.canonicalColor;

    // Définir la variable CSS pour la couleur canonique
    document.documentElement.style.setProperty('--current-canonical-color', color.hex);

    const labels = {
      fr: {
        bannerHeader: 'Bannière Liturgique du Jour',
        cycleText: `Cycle Triennal : Année ${dayInfo.yearCycle}`,
        ornamentNotice: 'Ornements & Liturgie :',
        sundayServices: 'Accès Rapide aux Cultes du Dimanche',
        morningWorship: 'Culte du Matin',
        morningDesc: 'Service de la Parole (Morning Worship / Sala ya Asubui)',
        startWorship: 'Ouvrir le Culte',
        holyCommunion: 'Sainte Cène',
        communionDesc: 'Liturgie Eucharistique (Holy Communion / Ushirika Mutakatifu)',
        dailySection: 'Prières Quotidiennes & Lectionnaire',
        morningPrayer: 'Office du Matin',
        eveningPrayer: 'Office du Soir',
        lectionary: 'Lectures du Jour',
        litaniesRdc: 'Litanies pour la RDC',
        africanFeastNotice: 'Commémoration Spéciale :'
      },
      en: {
        bannerHeader: 'Liturgical Banner of the Day',
        cycleText: `Triennial Cycle: Year ${dayInfo.yearCycle}`,
        ornamentNotice: 'Vestments & Rubrics:',
        sundayServices: 'Sunday Worship Services',
        morningWorship: 'Morning Worship',
        morningDesc: 'Service of the Word (Culte du Matin / Sala ya Asubui)',
        startWorship: 'Open Service',
        holyCommunion: 'Holy Communion',
        communionDesc: 'Eucharistic Liturgy (Sainte Cène / Ushirika Mutakatifu)',
        dailySection: 'Daily Prayer & Lectionary',
        morningPrayer: 'Morning Prayer',
        eveningPrayer: 'Evening Prayer',
        lectionary: 'Readings of the Day',
        litaniesRdc: 'Prayers for DR Congo',
        africanFeastNotice: 'Special Commemoration:'
      },
      sw: {
        bannerHeader: 'Bendera ya Liturjia ya Siku',
        cycleText: `Mzunguko wa Miaka Mitatu: Mwaka ${dayInfo.yearCycle}`,
        ornamentNotice: 'Mavazi ya Kikanuni na Maagizo:',
        sundayServices: 'Ibada za Siku ya Bwana (Jumapili)',
        morningWorship: 'Sala ya Asubui',
        morningDesc: 'Ibada ya Neno (Morning Worship / Culte du Matin)',
        startWorship: 'Fungua Ibada',
        holyCommunion: 'Ushirika Mutakatifu',
        communionDesc: 'Ibada ya Meza ya Bwana (Holy Communion / Sainte Cène)',
        dailySection: 'Sala za Kila Siku na Masomo',
        morningPrayer: 'Sala ya Asubui',
        eveningPrayer: 'Sala ya Jioni',
        lectionary: 'Masomo ya Siku',
        litaniesRdc: 'Maombi kwa Ajili ya Kongo',
        africanFeastNotice: 'Sikukuu ya Watakatifu:'
      }
    }[lang];

    const reading = getLectionaryReading(dayInfo);

    container.innerHTML = `
      <div class="main-app-content">
        <!-- Bannière du Jour Liturgique -->
        <section class="liturgical-banner ${isPriest ? 'priest-active' : ''}">
          <div class="banner-top-row">
            <div class="banner-date-badge">
              <span><i class="fa-solid fa-calendar-days" aria-hidden="true"></i> ${new Intl.DateTimeFormat(lang === 'sw' ? 'sw-CD' : lang, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }).format(dayInfo.date)}</span>
              <span><i class="fa-solid fa-circle icon-separator" aria-hidden="true"></i></span>
              <span>${labels.cycleText}</span>
            </div>
            ${isPriest ? `
            <div class="color-indicator-pill" style="background-color: ${color.hex}; color: ${contrastText(color.hex)};">
              <span><i class="fa-solid fa-circle" aria-hidden="true"></i></span>
              <span>${color.name[lang]}</span>
            </div>
            ` : ''}
          </div>

          <h2 class="banner-season-title">${dayInfo.seasonName[lang]}</h2>

          ${isPriest ? `
            <div class="banner-priest-ornament">
              <span><i class="fa-solid fa-shirt" aria-hidden="true"></i></span>
              <span><strong>${labels.ornamentNotice}</strong> ${color.ornament[lang]}</span>
            </div>
          ` : ''}

          ${dayInfo.commemoration ? `
            <div class="banner-commemoration-alert">
              <span><i class="fa-solid fa-cross" aria-hidden="true"></i></span>
              <span><strong>${labels.africanFeastNotice}</strong> ${dayInfo.commemoration.title[lang]}</span>
            </div>
          ` : ''}

          <div class="banner-verse">
            « ${getText(reading.verseOfDay, lang)} »
            <div style="font-weight: 700; margin-top: 4px; font-size: 12px; color: var(--text-light);">${reading.verseOfDay.ref} · ${labels.cycleText}</div>
          </div>
        </section>

        <!-- Accès Rapide aux Cultes du Dimanche -->
        <section class="section-container">
          <div class="section-header">
            <h3 class="section-title">
              <span><i class="fa-solid fa-church" aria-hidden="true"></i></span>
              <span>${labels.sundayServices}</span>
            </h3>
          </div>

          <div class="worship-grid">
            <!-- Carte Culte du Matin -->
            <div class="worship-card" data-service="morning_worship">
              <div>
                <div class="card-top">
                  <div class="card-icon"><i class="fa-solid fa-book-open" aria-hidden="true"></i></div>
                  <span class="card-badge">${lang === 'sw' ? 'Neno' : 'Parole'}</span>
                </div>
                <h4 class="card-title">${labels.morningWorship}</h4>
                <p class="card-subtitle">${labels.morningDesc}</p>
                <div class="card-languages-pills">
                  <span class="pill-tag">FR</span>
                  <span class="pill-tag">EN</span>
                  <span class="pill-tag">SW</span>
                </div>
              </div>
              <button class="card-btn" data-action="open-service" data-id="morning_worship">
                <span>${labels.startWorship}</span>
                <i class="fa-solid fa-arrow-right" aria-hidden="true"></i>
              </button>
            </div>

            <!-- Carte Sainte Cène -->
            <div class="worship-card" data-service="holy_communion">
              <div>
                <div class="card-top">
                  <div class="card-icon"><i class="fa-solid fa-wine-glass" aria-hidden="true"></i></div>
                  <span class="card-badge">${lang === 'sw' ? 'Ekaristi' : 'Eucharistie'}</span>
                </div>
                <h4 class="card-title">${labels.holyCommunion}</h4>
                <p class="card-subtitle">${labels.communionDesc}</p>
                <div class="card-languages-pills">
                  <span class="pill-tag">FR</span>
                  <span class="pill-tag">EN</span>
                  <span class="pill-tag">SW</span>
                </div>
              </div>
              <button class="card-btn" data-action="open-service" data-id="holy_communion">
                <span>${labels.startWorship}</span>
                <i class="fa-solid fa-arrow-right" aria-hidden="true"></i>
              </button>
            </div>
          </div>
        </section>

        <!-- Prières Quotidiennes & Lectionnaire -->
        <section class="section-container">
          <div class="section-header">
            <h3 class="section-title">
              <span><i class="fa-solid fa-hands-praying" aria-hidden="true"></i></span>
              <span>${labels.dailySection}</span>
            </h3>
          </div>

          <div class="pills-scroll-row">
            <button class="quick-action-pill" data-action="open-daily" data-office="morning">
              <i class="fa-solid fa-sun" aria-hidden="true"></i>
              <span>${labels.morningPrayer}</span>
            </button>
            <button class="quick-action-pill" data-action="open-daily" data-office="evening">
              <i class="fa-solid fa-moon" aria-hidden="true"></i>
              <span>${labels.eveningPrayer}</span>
            </button>
            <button class="quick-action-pill" data-action="nav" data-view="calendar">
              <i class="fa-solid fa-scroll" aria-hidden="true"></i>
              <span>${labels.lectionary}</span>
            </button>
            <button class="quick-action-pill" data-action="open-daily" data-office="litanies">
              <i class="fa-solid fa-flag" aria-hidden="true"></i>
              <span>${labels.litaniesRdc}</span>
            </button>
          </div>
        </section>
      </div>
    `;
  }

  /**
   * 2. Vue Culte Interactif (Liturgy Viewer)
   */
  static renderServiceViewer(container, state, dayInfo) {
    const lang = state.language;
    const isPriest = state.role === 'priest';
    const serviceId = state.activeServiceId;
    const service = serviceId === 'holy_communion' ? HOLY_COMMUNION_SERVICE : MORNING_WORSHIP_SERVICE;
    const isStepper = state.serviceMode === 'stepper';
    const activeStep = state.activeStepIndex;
    const totalSteps = service.sections.length;
    const currentSection = service.sections[activeStep] || service.sections[0];

    const labels = {
      fr: {
        back: 'Retour à l\'Accueil',
        stepperMode: 'Étape par étape',
        continuousMode: 'Déroulement continu',
        prev: 'Section précédente',
        next: 'Section suivante',
        finish: 'Terminer le Culte',
        postureStand: 'Debout (Stand)',
        postureKneel: 'À genoux (Kneel)',
        postureSit: 'Assis (Sit)',
        leader: 'Officiant / Pasteur',
        people: 'Assemblée (Tous)',
        priest: 'Prêtre Célébrant',
        all: 'Tous ensemble'
      },
      en: {
        back: 'Back to Home',
        stepperMode: 'Step-by-step',
        continuousMode: 'Continuous flow',
        prev: 'Previous section',
        next: 'Next section',
        finish: 'Conclude Service',
        postureStand: 'People Stand',
        postureKneel: 'People Kneel',
        postureSit: 'People Sit',
        leader: 'Leader / Minister',
        people: 'Congregation',
        priest: 'Celebrant Priest',
        all: 'All together'
      },
      sw: {
        back: 'Rudi Mwanzo',
        stepperMode: 'Hatua kwa hatua',
        continuousMode: 'Mfululizo wote',
        prev: 'Sehemu iliyotangulia',
        next: 'Sehemu inayofuata',
        finish: 'Kuhitimisha Ibada',
        postureStand: 'Simameni (Stand)',
        postureKneel: 'Pigeni magoti (Kneel)',
        postureSit: 'Kaeni chini (Sit)',
        leader: 'Kiongozi wa Ibada',
        people: 'Ushirika Wote',
        priest: 'Kasisi Mhudumu',
        all: 'Wote pamoja'
      }
    }[lang];

    // Posture mapping
    const getPostureHtml = (posture) => {
      if (posture === 'STAND') {
        return `<span class="posture-badge posture-stand"><i class="fa-solid fa-person" aria-hidden="true"></i> ${labels.postureStand}</span>`;
      } else if (posture === 'KNEEL') {
        return `<span class="posture-badge posture-kneel"><i class="fa-solid fa-person-praying" aria-hidden="true"></i> ${labels.postureKneel}</span>`;
      } else if (posture === 'SIT') {
        return `<span class="posture-badge posture-sit"><i class="fa-solid fa-chair" aria-hidden="true"></i> ${labels.postureSit}</span>`;
      }
      return '';
    };

    // Helper pour générer le contenu d'une section liturgique
    const renderSectionItems = (section) => {
      return section.items.map((item) => {
        // Filtrage saisonnier (ex: Gloria masqué en Carême)
        if (item.seasonFilter === 'LENT_ONLY' && dayInfo.seasonCode !== 'KUFUNGA') return '';
        if (item.seasonFilter === 'NOT_LENT' && dayInfo.seasonCode === 'KUFUNGA') return '';

        let html = '';

        // Rubrique d'autel / Maagizo
        if (item.rubric) {
          html += `
            <div class="rubric-box ${item.roleSpecific || item.speaker === 'PRIEST' ? 'priest-only' : ''}">
              <span><i class="fa-solid fa-cross" aria-hidden="true"></i> <em>${getText(item.rubric, lang)}</em></span>
            </div>
          `;
        }

        // Branche d'absolution ou bénédiction conditionnelle selon le rôle
        if (item.isAbsolution || item.priestVariant) {
          const variant = isPriest ? item.priestVariant : item.layLeaderVariant;
          const speakerClass = isPriest ? 'speaker-priest' : 'speaker-leader';
          const speakerName = isPriest ? labels.priest : labels.leader;

          html += `
            <div class="dialogue-card ${speakerClass}">
              <div class="dialogue-header-badge">
                <span>${speakerName}</span>
              </div>
              <div class="sacred-content">${getText(variant, lang)}</div>
            </div>
          `;

          if (item.response) {
            html += `
              <div class="dialogue-card speaker-people">
                <div class="dialogue-header-badge">
                  <span>${labels.people}</span>
                </div>
                <div class="sacred-content"><strong>${getText(item.response, lang)}</strong></div>
              </div>
            `;
          }
          return html;
        }

        // Dialogue liturgique (Call & Response)
        if (item.dialogue) {
          item.dialogue.forEach(d => {
            const isResponse = d.isResponse;
            const speakerClass = isResponse ? 'speaker-people' : 'speaker-leader';
            const speakerTitle = isResponse ? labels.people : labels.leader;

            html += `
              <div class="dialogue-card ${speakerClass}">
                <div class="dialogue-header-badge">
                  <span>${speakerTitle}</span>
                </div>
                <div class="sacred-content ${isResponse ? 'congregation-response' : ''}">${getText(d, lang)}</div>
              </div>
            `;
          });
          return html;
        }

        // Texte sacré standard ou récitation commune
        const isAll = item.speaker === 'ALL' || item.isResponse;
        const speakerClass = isAll ? 'speaker-all' : (item.speaker === 'PRIEST' ? 'speaker-priest' : 'speaker-leader');
        const speakerTitle = isAll ? labels.all : (item.speaker === 'PRIEST' ? labels.priest : labels.leader);

        html += `
          <div class="dialogue-card ${speakerClass}">
            <div class="dialogue-header-badge">
              <span>${speakerTitle}</span>
            </div>
            <div class="sacred-content ${isAll ? 'congregation-response' : ''}">${getText(item.content, lang)}</div>
          </div>
        `;

        return html;
      }).join('');
    };

    container.innerHTML = `
      <div class="viewer-container">
        <!-- Barre d'outils supérieure -->
        <div class="viewer-top-toolbar">
          <button class="back-to-home-btn" data-action="nav" data-view="home">
            <i class="fa-solid fa-arrow-left" aria-hidden="true"></i>
            <span>${labels.back}</span>
          </button>

          <div class="viewer-mode-switch">
            <button class="viewer-mode-btn ${isStepper ? 'active' : ''}" data-action="set-mode" data-mode="stepper">${labels.stepperMode}</button>
            <button class="viewer-mode-btn ${!isStepper ? 'active' : ''}" data-action="set-mode" data-mode="continuous">${labels.continuousMode}</button>
          </div>
        </div>

        <!-- Titre du Service -->
        <div style="margin-bottom: 16px;">
          <h2 style="font-size: clamp(20px, 5vw, 24px); font-weight: 800; line-height: 1.3; color: var(--text-main);">${service.title[lang]}</h2>
          <p style="font-size: clamp(13px, 3.6vw, 14px); color: var(--text-muted); font-style: italic;">${service.subtitle[lang]}</p>
        </div>

        <!-- Navigation Stepper (Onglets d'étapes) -->
        <div class="stepper-nav">
          ${service.sections.map((sec, idx) => `
            <button class="stepper-step-btn ${idx === activeStep ? 'active' : (idx < activeStep ? 'completed' : '')}"
                    data-action="go-step" data-index="${idx}">
              <span>${sec.title[lang].split('.')[0]}</span>
            </button>
          `).join('')}
        </div>

        ${isStepper ? `
          <!-- Mode Étape par Étape -->
          <div class="step-card-active">
            <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 16px; flex-wrap: wrap; gap: 8px;">
              <h3 style="font-size: 18px; font-weight: 800; color: var(--text-main);">${currentSection.title[lang]}</h3>
              ${getPostureHtml(currentSection.posture)}
            </div>

            <div class="liturgy-dialogue-flow">
              ${renderSectionItems(currentSection)}
            </div>

            <div class="stepper-controls">
              <button class="nav-step-btn" data-action="prev-step" ${activeStep === 0 ? 'disabled' : ''}>
                <i class="fa-solid fa-arrow-left" aria-hidden="true"></i>
                <span>${labels.prev}</span>
              </button>
              <span style="font-size: 13px; font-weight: 700; color: var(--text-muted);">${activeStep + 1} / ${totalSteps}</span>
              <button class="nav-step-btn" data-action="next-step" ${activeStep === totalSteps - 1 ? 'data-finish="true"' : ''}>
                <span>${activeStep === totalSteps - 1 ? labels.finish : labels.next}</span>
                <i class="fa-solid ${activeStep === totalSteps - 1 ? 'fa-check' : 'fa-arrow-right'}" aria-hidden="true"></i>
              </button>
            </div>
          </div>
        ` : `
          <!-- Mode Déroulement Continu -->
          <div class="continuous-flow">
            ${service.sections.map(sec => `
              <div style="margin-bottom: 32px; border-bottom: 2px dashed var(--border-color); padding-bottom: 24px;">
                <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 16px; flex-wrap: wrap; gap: 8px;">
                  <h3 style="font-size: 19px; font-weight: 800; color: var(--text-main);">${sec.title[lang]}</h3>
                  ${getPostureHtml(sec.posture)}
                </div>
                <div class="liturgy-dialogue-flow">
                  ${renderSectionItems(sec)}
                </div>
              </div>
            `).join('')}
          </div>
        `}
      </div>
    `;
  }

  /**
   * 3. Prières Quotidiennes & Litanies
   */
  static renderDailyOffices(container, state, dayInfo) {
    const lang = state.language;
    const canticle = dayInfo.canticleOfTheDay;
    const officeKey = state.activeServiceId || 'morning';

    let officeData = DAILY_OFFICES.morning;
    if (officeKey === 'evening' || officeKey === 'office_evening') {
      officeData = DAILY_OFFICES.evening;
    } else if (officeKey === 'litanies' || officeKey === 'litanies_rdc') {
      officeData = DAILY_OFFICES.nationalLitanies;
    }

    container.innerHTML = `
      <div class="viewer-container">
        <div class="viewer-top-toolbar">
          <button class="back-to-home-btn" data-action="nav" data-view="home">
            <i class="fa-solid fa-arrow-left" aria-hidden="true"></i>
            <span>${lang === 'sw' ? 'Rudi Mwanzo' : (lang === 'en' ? 'Back' : 'Retour')}</span>
          </button>

          <div class="viewer-mode-switch">
            <button class="viewer-mode-btn ${officeKey === 'morning' ? 'active' : ''}" data-action="open-daily" data-office="morning">
              ${lang === 'sw' ? 'Asubui' : (lang === 'en' ? 'Morning' : 'Matin')}
            </button>
            <button class="viewer-mode-btn ${officeKey === 'evening' ? 'active' : ''}" data-action="open-daily" data-office="evening">
              ${lang === 'sw' ? 'Jioni' : (lang === 'en' ? 'Evening' : 'Soir')}
            </button>
            <button class="viewer-mode-btn ${officeKey === 'litanies' ? 'active' : ''}" data-action="open-daily" data-office="litanies">
              ${lang === 'sw' ? 'Amani ya Kongo' : (lang === 'en' ? 'Peace for DRC' : 'Litanies RDC')}
            </button>
          </div>
        </div>

        <div style="margin-bottom: 20px;">
          <h2 style="font-size: clamp(19px, 4.8vw, 22px); font-weight: 800; line-height: 1.3; color: var(--text-main);">${officeData.title[lang]}</h2>
          ${officeData.subtitle ? `<p style="font-size: 13px; color: var(--text-muted); font-style: italic; margin-top: 4px;">${officeData.subtitle[lang]}</p>` : ''}
        </div>

        ${officeKey === 'morning' ? `
          <!-- Cantique Biblique Rotationnel du Jour -->
          <div style="background-color: var(--bg-card); border: 1px solid var(--color-canonical-gold); border-radius: var(--radius-md); padding: 16px; margin-bottom: 20px;">
            <div style="font-size: 11px; font-weight: 800; text-transform: uppercase; color: var(--color-canonical-gold); margin-bottom: 6px;">
              ${lang === 'sw' ? 'Wimbo wa Biblia wa Leo' : (lang === 'en' ? 'Daily Biblical Canticle' : 'Cantique Biblique du Jour')}
            </div>
            <h4 style="font-size: 16px; font-weight: 800; margin-bottom: 8px;">${canticle.name[lang]}</h4>
            <div class="sacred-content" style="font-style: italic;">${canticle.text[lang]}</div>
          </div>
        ` : ''}

        <div class="liturgy-dialogue-flow">
          ${officeData.sections ? officeData.sections.map(sec => `
            <div style="margin-bottom: 20px;">
              <h3 style="font-size: 16px; font-weight: 800; margin-bottom: 10px; color: var(--text-main);">${sec.title[lang]}</h3>
              ${sec.dialogue ? sec.dialogue.map(d => `
                <div class="dialogue-card ${d.isResponse ? 'speaker-people' : 'speaker-leader'}">
                  <div class="sacred-content ${d.isResponse ? 'congregation-response' : ''}">${d[lang]}</div>
                </div>
              `).join('') : ''}
              ${sec.content ? `
                <div class="dialogue-card speaker-all">
                  <div class="sacred-content">${sec.content[lang]}</div>
                </div>
              ` : ''}
            </div>
          `).join('') : ''}

          ${officeData.dialogue ? officeData.dialogue.map(d => `
            <div class="dialogue-card ${d.isResponse ? 'speaker-people' : 'speaker-leader'}">
              <div class="sacred-content ${d.isResponse ? 'congregation-response' : ''}">${d[lang]}</div>
            </div>
          `).join('') : ''}
        </div>
      </div>
    `;
  }

  /**
   * 4. Compilateur de Rite de Mariage (Module Ndoa — Slide 12)
   */
  static renderMarriageRite(container, state) {
    const lang = state.language;
    const data = MARRIAGE_RITE_DATA;

    const labels = {
      fr: {
        title: 'Configuration : Module Mariage (Ndoa)',
        reqFields: 'Champs Obligatoires (Requis)',
        consentCheck: 'Consentement public mutuel',
        vowsCheck: 'Échange des vœux (Viapo)',
        optParams: 'Paramètres Optionnels (Radio Buttons)',
        vowsFormat: 'Format des Vœux :',
        repeatLine: 'Répétition ligne par ligne (Mustari kwa mustari)',
        autonomous: 'Lecture autonome par l’utilisateur',
        covenantSymbol: 'Symbole de l’Alliance :',
        ringStd: 'Anneau standard (Pete)',
        customSymbol: 'Symbole coutumier local béni',
        groomName: 'Nom du Marié (Bwana Arusi) :',
        brideName: 'Nom de la Mariée (Bibi Arusi) :',
        compileBtn: 'Compiler le Rite de Mariage',
        compiledTitle: 'Rite de Mariage Personnalisé & Compilé'
      },
      en: {
        title: 'Configuration: Holy Matrimony Module (Ndoa)',
        reqFields: 'Required Fields (Mandatory)',
        consentCheck: 'Mutual public consent',
        vowsCheck: 'Exchange of vows (Viapo)',
        optParams: 'Optional Parameters (Radio Buttons)',
        vowsFormat: 'Format of Vows:',
        repeatLine: 'Line-by-line repetition (Mustari kwa mustari)',
        autonomous: 'Autonomous continuous reading',
        covenantSymbol: 'Token of Covenant:',
        ringStd: 'Standard Wedding Ring (Pete)',
        customSymbol: 'Blessed customary local token',
        groomName: 'Groom’s Name:',
        brideName: 'Bride’s Name:',
        compileBtn: 'Compile Marriage Rite',
        compiledTitle: 'Compiled Personalized Marriage Rite'
      },
      sw: {
        title: 'Mpangilio: Ibada ya Ndoa Takatifu',
        reqFields: 'Vipengele vya Lazima (Requis)',
        consentCheck: 'Makubaliano mbele ya wote',
        vowsCheck: 'Kiapo cha Ndoa (Viapo)',
        optParams: 'Chaguzi za Nyongeza',
        vowsFormat: 'Mbinu ya Kutoa Kiapo:',
        repeatLine: 'Kukariri mstari kwa mstari (Mustari kwa mustari)',
        autonomous: 'Kusoma mfululizo na maharusi wenyewe',
        covenantSymbol: 'Alama ya Agano:',
        ringStd: 'Pete ya kawaida ya ndoa',
        customSymbol: 'Alama ya kimila iliyowekwa wakfu',
        groomName: 'Jina la Bwana Arusi:',
        brideName: 'Jina la Bibi Arusi:',
        compileBtn: 'Tengeneza Ibada ya Ndoa',
        compiledTitle: 'Mpangilio Kamili wa Ibada ya Ndoa'
      }
    }[lang];

    container.innerHTML = `
      <div class="viewer-container">
        <div class="viewer-top-toolbar">
          <button class="back-to-home-btn" data-action="nav" data-view="home">
            <i class="fa-solid fa-arrow-left" aria-hidden="true"></i>
            <span>${lang === 'sw' ? 'Rudi Mwanzo' : (lang === 'en' ? 'Back' : 'Retour')}</span>
          </button>
        </div>

        <div class="marriage-card-box">
          <h2 style="font-size: clamp(18px, 4.6vw, 20px); font-weight: 800; line-height: 1.3; margin-bottom: 8px;">${labels.title}</h2>
          <p style="font-size: 13px; color: var(--text-muted); font-style: italic; margin-bottom: 20px;">
            « ${data.preface[lang]} »
          </p>

          <form id="marriage-compiler-form">
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(240px, 100%), 1fr)); gap: 16px; margin-bottom: 18px;">
              <div class="form-group-marriage">
                <label class="form-label-marriage">${labels.groomName}</label>
                <input type="text" id="groom-name" class="marriage-input" value="Jean" />
              </div>
              <div class="form-group-marriage">
                <label class="form-label-marriage">${labels.brideName}</label>
                <input type="text" id="bride-name" class="marriage-input" value="Marie" />
              </div>
            </div>

            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(260px, 100%), 1fr)); gap: 20px; margin-bottom: 20px;">
              <!-- Champs Obligatoires (Slide 12) -->
              <div>
                <h4 class="marriage-section-title">${labels.reqFields}</h4>
                <label class="marriage-option-label">
                  <input type="checkbox" checked disabled />
                  <span><i class="fa-solid fa-check" aria-hidden="true"></i> ${labels.consentCheck}</span>
                </label>
                <label class="marriage-option-label">
                  <input type="checkbox" checked disabled />
                  <span><i class="fa-solid fa-check" aria-hidden="true"></i> ${labels.vowsCheck}</span>
                </label>
              </div>

              <!-- Paramètres Optionnels (Slide 12) -->
              <div>
                <h4 class="marriage-section-title">${labels.optParams}</h4>
                <div style="font-size: 13px; font-weight: 700; margin-bottom: 6px; color: var(--text-muted);">${labels.vowsFormat}</div>
                <label class="marriage-option-label">
                  <input type="radio" name="vows_format" value="repeat_line_by_line" checked />
                  <span>${labels.repeatLine}</span>
                </label>
                <label class="marriage-option-label">
                  <input type="radio" name="vows_format" value="autonomous_reading" />
                  <span>${labels.autonomous}</span>
                </label>

                <div style="font-size: 13px; font-weight: 700; margin: 12px 0 6px 0; color: var(--text-muted);">${labels.covenantSymbol}</div>
                <label class="marriage-option-label">
                  <input type="radio" name="symbol_type" value="standard_ring" checked />
                  <span>${labels.ringStd}</span>
                </label>
                <label class="marriage-option-label">
                  <input type="radio" name="symbol_type" value="customary_symbol" />
                  <span>${labels.customSymbol}</span>
                </label>
              </div>
            </div>

            <button type="submit" class="compile-marriage-btn">
              <i class="fa-solid fa-ring" aria-hidden="true"></i> ${labels.compileBtn}
            </button>
          </form>
        </div>

        <div id="compiled-marriage-output" style="display: none;"></div>
      </div>
    `;
  }

  /**
   * 5. Calendrier Sanctoral & Lectionnaire
   */
  static renderCalendar(container, state, dayInfo) {
    const lang = state.language;
    const reading = getLectionaryReading(dayInfo);
    const anchors = LiturgicalEngine.getLiturgicalYearAnchors(dayInfo.date);
    const selectedKey = state.simulatedDate || dayInfo.formattedDateStr;

    const labels = {
      fr: {
        title: 'Calendrier Liturgique & Sanctoral Africain',
        subtitle: 'Cycles triennaux, saisons canoniques et fêtes mémoriales de l’Afrique',
        yearLabel: 'Année liturgique',
        todayLabel: 'Aujourd’hui',
        currentSeason: 'Saison',
        feastsTitle: 'Saisons et grandes dates',
        feastsHint: 'Touchez une date pour prévisualiser la liturgie de ce jour. Toutes les saisons sont calculées pour l’année liturgique en cours.',
        preview: 'Aperçu',
        simulated: 'Aperçu du',
        reset: 'Revenir à aujourd’hui',
        readingsTitle: `Lectures du Dimanche Actuel — Année ${dayInfo.yearCycle}`,
        ot: 'Ancien Testament',
        psalm: 'Psaume Répons',
        epistle: 'Épître',
        gospel: 'Saint Évangile',
        africanTitle: 'Grandes Commémorations Africaines & Congolaises',
        nextOccurrence: 'Prochaine occurrence',
        todayBadge: 'Aujourd’hui'
      },
      en: {
        title: 'Liturgical Calendar & African Sanctoral',
        subtitle: 'Triennial cycles, canonical seasons and African memorial feasts',
        yearLabel: 'Liturgical year',
        todayLabel: 'Today',
        currentSeason: 'Season',
        feastsTitle: 'Seasons and major dates',
        feastsHint: 'Tap a date to preview that day’s liturgy. Every season is computed for the current liturgical year.',
        preview: 'Preview',
        simulated: 'Preview of',
        reset: 'Back to today',
        readingsTitle: `Readings of the Sunday — Year ${dayInfo.yearCycle}`,
        ot: 'Old Testament',
        psalm: 'Responsorial Psalm',
        epistle: 'Epistle',
        gospel: 'Holy Gospel',
        africanTitle: 'Major African & Congolese Commemorations',
        nextOccurrence: 'Next occurrence',
        todayBadge: 'Today'
      },
      sw: {
        title: 'Kalendari ya Liturjia na Watakatifu wa Afrika',
        subtitle: 'Mizunguko ya miaka mitatu na sikukuu za mashahidi wa Afrika',
        yearLabel: 'Mwaka wa liturjia',
        todayLabel: 'Leo',
        currentSeason: 'Majira',
        feastsTitle: 'Majira na tarehe kuu',
        feastsHint: 'Gusa tarehe ili kuona liturjia ya siku hiyo. Majira yote yanahesabiwa kwa mwaka huu wa liturjia.',
        preview: 'Onyesha',
        simulated: 'Muonekano wa',
        reset: 'Rudi leo',
        readingsTitle: `Masomo ya Jumapili Hii — Mwaka ${dayInfo.yearCycle}`,
        ot: 'Agano la Kale',
        psalm: 'Zaburi',
        epistle: 'Waraka',
        gospel: 'Injili Takatifu',
        africanTitle: 'Kumbukumbu za Watakatifu wa Afrika na Kongo',
        nextOccurrence: 'Tukio lijalo',
        todayBadge: 'Leo'
      }
    }[lang] || {};

    const seasonLabel = (code) => (SEASON_LABELS[code] ? SEASON_LABELS[code][lang] : '');
    const colorHex = (code) => (LITURGICAL_COLORS[code] ? LITURGICAL_COLORS[code].hex : LITURGICAL_COLORS.GREEN.hex);

    const commemorations = AFRICAN_COMMEMORATIONS
      .map(c => ({ ...c, nextDate: LiturgicalEngine.getNextFeastDate(c.month, c.day, dayInfo.date) }))
      .sort((a, b) => a.nextDate - b.nextDate);

    container.innerHTML = `
      <div class="viewer-container">
        <div class="viewer-top-toolbar">
          <button class="back-to-home-btn" data-action="nav" data-view="home">
            <i class="fa-solid fa-arrow-left" aria-hidden="true"></i>
            <span>${lang === 'sw' ? 'Rudi Mwanzo' : (lang === 'en' ? 'Back' : 'Retour')}</span>
          </button>
        </div>

        <div style="margin-bottom: 20px;">
          <h2 style="font-size: clamp(19px, 4.8vw, 22px); font-weight: 800; line-height: 1.3; color: var(--text-main);">${labels.title}</h2>
          <p style="font-size: 13px; color: var(--text-muted);">${labels.subtitle}</p>
        </div>

        <!-- Année liturgique en cours -->
        <section class="calendar-card">
          <div class="calendar-year-head">
            <div>
              <div class="calendar-eyebrow">${labels.yearLabel}</div>
              <div class="calendar-year-range">${anchors.startYear} – ${anchors.endYear}</div>
              <div class="calendar-range-dates">
                ${formatFeastDate(anchors.startDate, lang)} — ${formatFeastDate(anchors.endDate, lang)}
              </div>
            </div>
            <div class="calendar-today-block">
              <span class="calendar-eyebrow">${labels.todayLabel}</span>
              <strong>${formatFeastDate(dayInfo.date, lang, { withWeekday: true })}</strong>
              <span class="season-chip" style="--chip-color: ${dayInfo.canonicalColor.hex};">
                ${labels.currentSeason} : ${dayInfo.seasonName[lang]}
              </span>
            </div>
          </div>

          ${state.simulatedDate ? `
            <div class="calendar-preview-notice">
              <span><i class="fa-solid fa-eye" aria-hidden="true"></i> ${labels.simulated} ${formatFeastDate(dayInfo.date, lang, { withWeekday: true })}</span>
              <button type="button" class="quick-action-pill" data-action="simulate-date" data-date="">${labels.reset}</button>
            </div>
          ` : ''}
        </section>

        <!-- Saisons & grandes dates : chaque ligne prévisualise sa date -->
        <section class="calendar-card">
          <h3 class="calendar-card-title">${labels.feastsTitle}</h3>
          <p class="calendar-card-hint">${labels.feastsHint}</p>
          <div class="calendar-anchor-list">
            ${anchors.items.map(item => {
              const key = dateKey(item.date);
              const active = key === selectedKey;
              return `
                <button type="button" class="calendar-anchor-row${active ? ' is-active' : ''}"
                  data-action="simulate-date" data-date="${key}"
                  aria-label="${labels.preview} : ${item.name[lang]} — ${formatFeastDate(item.date, lang)}">
                  <span class="calendar-anchor-date">${formatFeastDate(item.date, lang, { withWeekday: true })}</span>
                  <span class="calendar-anchor-main">
                    <span class="calendar-anchor-name">${item.name[lang]}</span>
                    <span class="calendar-anchor-season" style="--chip-color: ${colorHex(item.color)};">${seasonLabel(item.seasonCode)}</span>
                  </span>
                  <span class="calendar-anchor-action"><i class="fa-solid fa-chevron-right" aria-hidden="true"></i></span>
                </button>
              `;
            }).join('')}
          </div>
        </section>

        <!-- Lectures du Lectionnaire -->
        <div style="background-color: var(--bg-card); border: 1px solid var(--border-color); border-radius: var(--radius-md); padding: 20px; margin-bottom: 24px;">
          <h3 style="font-size: 17px; font-weight: 800; margin-bottom: 14px; color: var(--text-main);">${labels.readingsTitle}</h3>

          <div style="display: grid; gap: 14px;">
            <div style="padding: 12px; background-color: var(--bg-secondary); border-radius: var(--radius-sm);">
              <span style="font-size: 11px; font-weight: 800; text-transform: uppercase; color: var(--text-light);">${labels.ot}</span>
              <div style="font-weight: 700; margin: 2px 0;">${reading.ot.ref}</div>
              <div class="sacred-content" style="font-size: 14px;">${getText(reading.ot, lang)}</div>
            </div>

            <div style="padding: 12px; background-color: var(--bg-secondary); border-radius: var(--radius-sm);">
              <span style="font-size: 11px; font-weight: 800; text-transform: uppercase; color: var(--text-light);">${labels.psalm}</span>
              <div style="font-weight: 700; margin: 2px 0;">${reading.psalm.ref}</div>
              <div class="sacred-content" style="font-size: 14px;">${getText(reading.psalm, lang)}</div>
            </div>

            <div style="padding: 12px; background-color: var(--bg-secondary); border-radius: var(--radius-sm);">
              <span style="font-size: 11px; font-weight: 800; text-transform: uppercase; color: var(--text-light);">${labels.epistle}</span>
              <div style="font-weight: 700; margin: 2px 0;">${reading.epistle.ref}</div>
              <div class="sacred-content" style="font-size: 14px;">${getText(reading.epistle, lang)}</div>
            </div>

            <div style="padding: 12px; background-color: var(--response-bg); border-left: 4px solid var(--response-color); border-radius: var(--radius-sm);">
              <span style="font-size: 11px; font-weight: 800; text-transform: uppercase; color: var(--response-color);">${labels.gospel}</span>
              <div style="font-weight: 700; margin: 2px 0;">${reading.gospel.ref}</div>
              <div class="sacred-content" style="font-size: 14px; font-weight: 600;">${getText(reading.gospel, lang)}</div>
            </div>
          </div>
        </div>

        <!-- Fêtes Sanctorales Africaines -->
        <div style="background-color: var(--bg-card); border: 1px solid var(--border-color); border-radius: var(--radius-md); padding: 20px;">
          <h3 style="font-size: 17px; font-weight: 800; margin-bottom: 14px; color: var(--text-main);">${labels.africanTitle}</h3>

          <div style="display: grid; gap: 12px;">
            ${commemorations.map(c => {
              const isToday = dateKey(c.nextDate) === dayInfo.formattedDateStr;
              const pillColor = c.color === 'RED' ? '#C62828' : '#D4AF37';
              return `
                <div class="calendar-commemoration${isToday ? ' is-today' : ''}">
                  <div class="calendar-commemoration-row">
                    <span class="calendar-commemoration-date">${formatFeastDate(c.nextDate, lang)}</span>
                    ${isToday ? `<span class="calendar-today-badge">${labels.todayBadge}</span>` : ''}
                    <span class="color-indicator-pill" style="background-color: ${pillColor}; color: ${contrastText(pillColor)}; font-size: 10px;">${c.color}</span>
                  </div>
                  <div class="calendar-commemoration-title">${c.title[lang]}</div>
                  <div class="sacred-content" style="font-size: 13px; font-style: italic; color: var(--text-muted);">
                    « ${c.collecte[lang]} »
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      </div>
    `;
  }
}
