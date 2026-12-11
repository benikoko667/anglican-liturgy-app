/**
 * Application Principale Liturgie Anglicane — Diocèse de Goma
 * Orchestration d'état, routage et liaisons d'événements
 */

import { appState } from './state.js';
import { LiturgicalEngine } from './liturgical-engine.js';
import { UIRenderer } from './ui-renderer.js';
import { dismissSplash } from './splash.js';
import { MARRIAGE_RITE_DATA } from './data/marriage-rite.js';
import { MORNING_WORSHIP_SERVICE } from './data/morning-worship.js';
import { HOLY_COMMUNION_SERVICE } from './data/holy-communion.js';

/** Échappe les valeurs saisies avant injection dans innerHTML. */
export function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

/** Vues acceptées dans une URL (évite l'injection d'état arbitraire). */
export const VALID_VIEWS = ['home', 'service_viewer', 'daily_offices', 'marriage_rite', 'calendar'];

/** Convertit une hash de routage en patch d'état. */
export function parseRoute(hash) {
  const params = new URLSearchParams(String(hash || '').replace(/^#/, ''));
  const patch = {};

  const view = params.get('view');
  if (VALID_VIEWS.includes(view)) patch.currentView = view;

  const service = params.get('service');
  if (service && /^[a-z0-9_]+$/.test(service)) patch.activeServiceId = service;

  const step = Number.parseInt(params.get('step') || '', 10);
  if (Number.isInteger(step) && step >= 0) patch.activeStepIndex = step;

  const date = params.get('date') || '';
  if (/^\d{4}-\d{2}-\d{2}$/.test(date)) patch.simulatedDate = date;

  return patch;
}

/** Construit la hash correspondant à l'état courant. */
export function buildRoute(state) {
  const params = new URLSearchParams();
  params.set('view', VALID_VIEWS.includes(state.currentView) ? state.currentView : 'home');

  if (state.currentView !== 'home' && state.activeServiceId) {
    params.set('service', state.activeServiceId);
    if (state.currentView === 'service_viewer') {
      params.set('step', String(Math.max(0, state.activeStepIndex || 0)));
    }
  }
  if (state.simulatedDate) params.set('date', state.simulatedDate);

  return `#${params.toString()}`;
}

export class AnglicanApp {
  constructor() {
    this.appRoot = document.getElementById('app');
    this.previousState = null;
    this.init();
  }

  init() {
    // 1. Initialiser le Service Worker PWA (Offline-First)
    this.registerServiceWorker();

    // 2. Appliquer un éventuel lien profond AVANT l'abonnement : le premier rendu
    //    utilise déjà la vue demandée par l'URL (rafraîchissement = même section).
    this.initRouter();

    // 2 bis. Bouton retour physique Android (Capacitor, si disponible)
    this.initAndroidBackButton();

    // 3. Écouter les changements d'état
    appState.subscribe(state => this.onStateChange(state));

    // 4. Attacher la délégation globale des événements d'interface
    this.attachEventListeners();

    // 5. Suivre la date de l'appareil (minuit local, retour d'onglet)
    this.watchDeviceDate();

    // 6. Appliquer l'état sauvegardé (thème, police, rôle, langue) puis premier rendu.
    //    onStateChange() synchronise les contrôles du header et le document avant de rendre la vue.
    this.onStateChange(appState.getState());

    // 7. Configuration initiale : demander le rôle (prêtre / fidèle) au premier lancement.
    this.initSetupOverlay();

    // 8. La première vue est rendue : on peut retirer l'écran de démarrage.
    dismissSplash();
  }

  /** Initialise le routage : lien profond au chargement + retour navigateur. */
  initRouter() {
    if (typeof window === 'undefined') return;

    this.navigationDepth = 0;
    const deepLink = parseRoute(window.location.hash);
    if (Object.keys(deepLink).length) appState.set(deepLink);

    this.suppressRoutePush = true;
    const restoreFromUrl = () => {
      this.suppressRoutePush = true;
      try {
        const route = parseRoute(window.location.hash);
        const state = appState.getState();
        const changed = Object.keys(route).some(key => state[key] !== route[key]);
        if (changed) appState.set(route);
      } finally {
        this.suppressRoutePush = false;
      }
    };
    window.addEventListener('popstate', restoreFromUrl);
    window.addEventListener('hashchange', restoreFromUrl);
    this.suppressRoutePush = false;
  }

  /**
   * Sur Android, le bouton retour matériel n'utilise pas l'historique du WebView.
   * Capacitor expose le plugin App via le bridge global : aucune importation
   * bare module n'est nécessaire dans cette application sans bundler.
   */
  initAndroidBackButton() {
    if (typeof window === 'undefined') return;

    const appPlugin = window.Capacitor?.Plugins?.App;
    if (!appPlugin || typeof appPlugin.addListener !== 'function') return;

    appPlugin.addListener('backButton', () => {
      // Une fenêtre de configuration ouverte se ferme en premier : le bouton
      // retour ne doit jamais quitter l'application par-dessus un réglage.
      if (typeof document !== 'undefined' && document.getElementById('setup-overlay')) {
        if (!this.setupFirstRun) this.hideSetupOverlay();
        return;
      }
      if ((this.navigationDepth || 0) > 0) {
        this.navigationDepth -= 1;
        window.history.back();
        return;
      }
      if (typeof appPlugin.exitApp === 'function') appPlugin.exitApp();
    });
  }

  /** Écrit la vue courante dans l'historique (une entrée par navigation). */
  syncUrl(previous, state) {
    if (!previous || this.suppressRoutePush || typeof window === 'undefined') return;

    const routeKeys = ['currentView', 'activeServiceId', 'activeStepIndex', 'simulatedDate'];
    if (!routeKeys.some(key => previous[key] !== state[key])) return;

    const hash = buildRoute(state);
    if (window.location.hash === hash) return;

    const url = `${window.location.pathname || ''}${window.location.search || ''}${hash}`;
    try {
      window.history.pushState({ view: state.currentView }, '', url);
    } catch (err) {
      // file:// ou navigateur bridé : affecter la hash crée aussi une entrée d'historique.
      window.location.hash = hash;
    }
    this.navigationDepth = (this.navigationDepth || 0) + 1;
  }

  registerServiceWorker() {
    if (!('serviceWorker' in navigator)) return;

    window.addEventListener('load', async () => {
      try {
        // `updateViaCache: 'none'` : le navigateur ne doit jamais resservir un
        // sw.js périmé depuis son cache HTTP, sinon la nouvelle version n'est
        // même pas détectée et aucune mise à jour ne se produit.
        const registration = await navigator.serviceWorker.register('./sw.js', {
          updateViaCache: 'none'
        });
        console.log('PWA ServiceWorker actif, diocèse offline garanti:', registration.scope);

        // Une nouvelle version est installée en arrière-plan : proposer de l'activer.
        registration.addEventListener('updatefound', () => {
          const newWorker = registration.installing;
          if (!newWorker) return;
          newWorker.addEventListener('statechange', () => {
            if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
              this.showUpdateBanner(() => newWorker.postMessage({ type: 'SKIP_WAITING' }));
            }
          });
        });

        // Vérifier les mises à jour au chargement, au retour d'onglet/focus et
        // périodiquement : une app installée peut rester ouverte plusieurs jours.
        const checkForUpdate = () => {
          registration.update().catch((err) => {
            console.warn('[PWA] Vérification de mise à jour impossible:', err);
          });
        };
        checkForUpdate();
        window.addEventListener('focus', checkForUpdate);
        document.addEventListener('visibilitychange', () => {
          if (!document.hidden) checkForUpdate();
        });
        window.setInterval(checkForUpdate, 60_000);

        // Recharger la page quand le nouveau worker prend le contrôle.
        let reloaded = false;
        navigator.serviceWorker.addEventListener('controllerchange', () => {
          if (reloaded) return;
          reloaded = true;
          window.location.reload();
        });

        navigator.serviceWorker.addEventListener('message', (event) => {
          if (event.data && event.data.type === 'CACHE_UPDATED') {
            console.info('[PWA] Cache actualisé en', event.data.version);
          }
        });
      } catch (err) {
        console.warn('ServiceWorker enregistrement (normal en dev local file://):', err);
      }
    });
  }

  /**
   * Dépannage : vider les caches, désenregistrer les service workers puis
   * recharger avec un paramètre anti-cache. Fonctionne même si le SW installé
   * est une ancienne version qui ne connaît pas le message FORCE_UPDATE.
   */
  async forceAppUpdate() {
    try {
      if ('caches' in window) {
        const keys = await caches.keys();
        await Promise.all(
          keys
            .filter((key) => key.startsWith('anglican-liturgy-'))
            .map((key) => caches.delete(key))
        );
      }
      if ('serviceWorker' in navigator) {
        const registrations = await navigator.serviceWorker.getRegistrations();
        await Promise.all(registrations.map((registration) => registration.unregister()));
      }
    } catch (err) {
      console.warn('[PWA] Nettoyage forcé partiel:', err);
    }

    const url = new URL(window.location.href);
    url.searchParams.set('_app_update', String(Date.now()));
    window.location.replace(url.toString());
  }

  showUpdateBanner(activateUpdate) {
    if (document.getElementById('app-update-banner')) return;

    const messages = {
      fr: { text: 'Une nouvelle version de la liturgie est disponible.', action: 'Mettre à jour' },
      en: { text: 'A new version of the liturgy is available.', action: 'Update' },
      sw: { text: 'Toleo jipya la liturjia linapatikana.', action: 'Sasisha' }
    };
    const language = appState.getState().language;
    const labels = messages[language] || messages.fr;

    const banner = document.createElement('div');
    banner.id = 'app-update-banner';
    banner.setAttribute('role', 'status');
    banner.style.cssText = 'position:fixed;top:0;left:0;right:0;z-index:9999;display:flex;align-items:center;justify-content:center;gap:12px;padding:12px 16px;background:#1E293B;color:#fff;font-size:14px;box-shadow:0 2px 8px rgba(0,0,0,.3)';

    const text = document.createElement('span');
    text.textContent = labels.text;

    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = labels.action;
    button.style.cssText = 'background:#D4AF37;color:#111827;border:0;border-radius:6px;padding:8px 14px;font-weight:700;min-height:44px;cursor:pointer';
    button.addEventListener('click', () => {
      banner.remove();
      activateUpdate();
    });

    banner.append(text, button);
    document.body.appendChild(banner);
  }

  getCurrentDate() {
    const state = appState.getState();
    if (state.simulatedDate) {
      const parts = state.simulatedDate.split('-');
      return new Date(parseInt(parts[0]), parseInt(parts[1]) - 1, parseInt(parts[2]));
    }
    return new Date();
  }

  /** Date locale de l'appareil au format YYYY-MM-DD (jamais de décalage UTC). */
  localDateKey(date) {
    return [
      date.getFullYear(),
      String(date.getMonth() + 1).padStart(2, '0'),
      String(date.getDate()).padStart(2, '0')
    ].join('-');
  }

  /**
   * L'app suit la date de l'appareil : détection du passage à minuit et
   * reprise après veille / changement d'onglet (les timers sont gelés alors).
   */
  watchDeviceDate() {
    if (typeof window === 'undefined') return;
    this.todayKey = this.localDateKey(new Date());

    const check = () => this.checkDeviceDate();
    document.addEventListener('visibilitychange', check);
    window.addEventListener('focus', check);
    this.scheduleMidnightCheck();
  }

  /** Reprogramme une vérification juste après minuit (heure locale). */
  scheduleMidnightCheck() {
    const now = new Date();
    const nextMidnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, 0, 0, 2);
    const delay = Math.max(1000, nextMidnight.getTime() - now.getTime());

    if (this.midnightTimer) clearTimeout(this.midnightTimer);
    this.midnightTimer = setTimeout(() => {
      this.checkDeviceDate();
      this.scheduleMidnightCheck();
    }, delay);
    // Ne pas maintenir le processus de test en vie pendant la nuit.
    if (typeof this.midnightTimer.unref === 'function') this.midnightTimer.unref();
  }

  /** Recalcule la liturgie si le jour de l'appareil a changé. */
  checkDeviceDate() {
    const key = this.localDateKey(new Date());
    if (key === this.todayKey) return false;
    this.todayKey = key;

    // Une date simulée depuis le calendrier reste active jusqu'à nouvelle action.
    if (appState.getState().simulatedDate) return true;

    this.render({ resetScroll: false });
    this.announceDateChange();
    return true;
  }

  /** Annonce le nouveau jour aux lecteurs d'écran. */
  announceDateChange() {
    const region = document.getElementById('app-live-region');
    if (!region) return;
    const dict = {
      fr: 'Date liturgique mise à jour',
      en: 'Liturgical date updated',
      sw: 'Tarehe ya liturjia imesasishwa'
    };
    region.textContent = dict[appState.getState().language] || dict.fr;
  }

  onStateChange(state) {
    const previous = this.previousState;

    // Mettre à jour l'attribut du document pour le thème et la taille
    document.documentElement.setAttribute('data-theme', state.theme);
    document.documentElement.setAttribute('lang', state.language);
    document.body.setAttribute('data-role', state.role);
    document.body.className = `font-${state.fontSize}`;
    // Après la configuration initiale, la barre de rôle permanente est masquée :
    // le choix reste accessible via le bouton « réglages » de l'en-tête.
    if (document.body.classList) {
      document.body.classList.toggle('onboarded', !!state.onboarded);
    }

    // Mettre à jour la barre d'en-tête (langues, boutons de rôles)
    this.updateHeaderControls(state);

    // Si la fenêtre de configuration est ouverte, la relire dans la nouvelle langue.
    if (previous && previous.language !== state.language && document.getElementById('setup-overlay')) {
      this.renderSetupOverlay();
    }

    // Mettre à jour la barre de navigation inférieure
    this.updateBottomNav(state);

    // Thème et taille de police ne modifient pas le HTML : on évite un re-rendu
    // complet qui ferait perdre la position de lecture et le formulaire de mariage.
    const needsRender = !previous || this.contentStateChanged(previous, state);
    if (needsRender) {
      const viewChanged = !previous || previous.currentView !== state.currentView;
      const formState = !viewChanged && state.currentView === 'marriage_rite'
        ? this.captureMarriageFormState()
        : null;

      this.render({ resetScroll: viewChanged, focusView: viewChanged && !!previous });
      this.restoreMarriageFormState(formState);
    }

    this.announceStateChange(previous, state);
    this.syncUrl(previous, state);
    this.previousState = { ...state };
  }

  /** Annonce les changements pertinents dans une région aria-live dédiée. */
  announceStateChange(previous, state) {
    if (!previous) return;
    const region = document.getElementById('app-live-region');
    if (!region) return;

    const dict = {
      fr: { language: 'Langue', role: 'Rôle', view: 'Vue' },
      en: { language: 'Language', role: 'Role', view: 'View' },
      sw: { language: 'Lugha', role: 'Jukumu', view: 'Sehemu' }
    }[state.language] || { language: 'Language', role: 'Role', view: 'View' };

    const parts = [];
    if (previous.language !== state.language) parts.push(`${dict.language}: ${state.language}`);
    if (previous.role !== state.role) parts.push(`${dict.role}: ${state.role}`);
    if (previous.currentView !== state.currentView) parts.push(`${dict.view}: ${state.currentView}`);
    region.textContent = parts.join('. ');
  }

  /** Vrai si l'état modifie le contenu affiché (et impose donc un rendu). */
  contentStateChanged(previous, state) {
    const contentKeys = [
      'language', 'role', 'currentView',
      'activeServiceId', 'activeStepIndex', 'serviceMode', 'simulatedDate'
    ];
    return contentKeys.some(key => previous[key] !== state[key]);
  }

  /** Capture les champs du rite de mariage avant un re-rendu de la même vue. */
  captureMarriageFormState() {
    const form = document.getElementById('marriage-compiler-form');
    if (!form) return null;

    const fields = {};
    const checked = {};
    form.querySelectorAll('input').forEach(input => {
      if (input.id) fields[input.id] = input.value;
      if (input.type === 'radio' || input.type === 'checkbox') {
        checked[`${input.name}:${input.value}`] = input.checked;
      }
    });

    const output = document.getElementById('compiled-marriage-output');
    return {
      fields,
      checked,
      riteHtml: output ? output.innerHTML : '',
      riteVisible: output ? output.style.display : 'none'
    };
  }

  /** Restaure le formulaire et le rite compilé après le re-rendu. */
  restoreMarriageFormState(snapshot) {
    if (!snapshot) return;

    const form = document.getElementById('marriage-compiler-form');
    if (form) {
      form.querySelectorAll('input').forEach(input => {
        if (input.id && snapshot.fields[input.id] !== undefined) {
          input.value = snapshot.fields[input.id];
        }
        if (input.type === 'radio' || input.type === 'checkbox') {
          const key = `${input.name}:${input.value}`;
          if (snapshot.checked[key] !== undefined) input.checked = snapshot.checked[key];
        }
      });
    }

    const output = document.getElementById('compiled-marriage-output');
    if (output && snapshot.riteHtml) {
      output.innerHTML = snapshot.riteHtml;
      output.style.display = snapshot.riteVisible || 'block';
    }
  }

  /** Libellés localisés de la fenêtre de configuration initiale. */
  getSetupLabels(lang) {
    return {
      fr: {
        eyebrow: 'Diocèse Anglican de Goma',
        title: 'Bienvenue dans Liturgie Goma',
        intro: 'Choisissez comment vous suivez le culte. Ce réglage peut être modifié à tout moment depuis l’en-tête.',
        priestTitle: 'Prêtre / Officiant',
        priestDesc: 'Affiche les couleurs liturgiques, les ornements et les rubriques d’autel.',
        faithfulTitle: 'Fidèle / Assemblée',
        faithfulDesc: 'Pour suivre et participer au culte : les prières, les réponses et les gestes à faire au bon moment, sans les indications réservées aux officiants.',
        langLabel: 'Langue',
        close: 'Fermer',
        footnote: 'Vous pourrez changer ce choix avec le bouton « réglages » de l’en-tête.'
      },
      en: {
        eyebrow: 'Anglican Diocese of Goma',
        title: 'Welcome to Liturgie Goma',
        intro: 'Choose how you follow the service. You can change this setting at any time from the header.',
        priestTitle: 'Priest / Officiant',
        priestDesc: 'Shows liturgical colours, vestments and altar rubrics.',
        faithfulTitle: 'Faithful / Congregation',
        faithfulDesc: 'To follow and take part in the service: the prayers, responses and actions to do at the right time, without the notes reserved for officiants.',
        langLabel: 'Language',
        close: 'Close',
        footnote: 'You can change this choice with the settings button in the header.'
      },
      sw: {
        eyebrow: 'Dayosisi ya Anglikana ya Goma',
        title: 'Karibu Liturgie Goma',
        intro: 'Chagua jinsi unavyofuata ibada. Unaweza kubadilisha mipangilio hii wakati wowote kwenye kichwa.',
        priestTitle: 'Kasisi / Mhudumu',
        priestDesc: 'Huonyesha rangi za liturjia, mavazi na maagizo ya madhabahu.',
        faithfulTitle: 'Waumini / Kusanyiko',
        faithfulDesc: 'Kwa kufuata na kushiriki ibada: maombi, majibu na matendo ya kufanya kwa wakati wake, bila maelekezo yaliyokusudiwa wahudumu.',
        langLabel: 'Lugha',
        close: 'Funga',
        footnote: 'Unaweza kubadilisha chaguo hili kwa kitufe cha mipangilio kwenye kichwa.'
      }
    }[lang] || {
      eyebrow: '', title: '', intro: '', priestTitle: '', priestDesc: '',
      faithfulTitle: '', faithfulDesc: '', langLabel: '', close: '', footnote: ''
    };
  }

  /** Au premier lancement, demander le rôle avant d'utiliser l'application. */
  initSetupOverlay() {
    if (!appState.getState().onboarded) {
      this.showSetupOverlay({ firstRun: true });
    }
  }

  /** Ouvre la fenêtre de configuration (premier lancement ou réglages). */
  showSetupOverlay({ firstRun = false } = {}) {
    if (typeof document === 'undefined' || !document.body) return;
    this.setupFirstRun = firstRun;

    let overlay = document.getElementById('setup-overlay');
    if (!overlay) {
      overlay = document.createElement('div');
      overlay.id = 'setup-overlay';
      document.body.appendChild(overlay);
    }

    this.renderSetupOverlay();

    const firstChoice = overlay.querySelector('[data-onboard-role]');
    if (firstChoice && typeof firstChoice.focus === 'function') {
      firstChoice.focus({ preventScroll: true });
    }
  }

  /** (Re)construit le contenu localisé de la fenêtre de configuration. */
  renderSetupOverlay() {
    if (typeof document === 'undefined') return;
    const overlay = document.getElementById('setup-overlay');
    if (!overlay) return;

    const state = appState.getState();
    const labels = this.getSetupLabels(state.language);
    const canClose = !this.setupFirstRun;
    const languageButtons = ['fr', 'en', 'sw'].map(code => `
      <button type="button" class="lang-btn${state.language === code ? ' active' : ''}" data-lang="${code}" role="radio" aria-checked="${state.language === code}">${code.toUpperCase()}</button>
    `).join('');

    overlay.className = canClose ? 'setup-overlay has-close' : 'setup-overlay';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-labelledby', 'setup-title');
    overlay.innerHTML = `
      <div class="setup-panel">
        ${canClose ? `
          <button type="button" class="icon-btn setup-close" data-action="close-setup" aria-label="${labels.close}">
            <i class="fa-solid fa-xmark" aria-hidden="true"></i>
          </button>
        ` : ''}
        <img class="setup-logo" src="assets/icons/logo%20EAC%20Goma.png" alt="">
        <div class="setup-eyebrow">${labels.eyebrow}</div>
        <h2 class="setup-title" id="setup-title">${labels.title}</h2>
        <p class="setup-intro">${labels.intro}</p>

        <div class="setup-roles" role="radiogroup" aria-label="${labels.title}">
          <button type="button" class="setup-role-card${state.role === 'priest' ? ' is-selected' : ''}"
            data-onboard-role="priest" role="radio" aria-checked="${state.role === 'priest'}">
            <span class="setup-role-icon"><i class="fa-solid fa-cross" aria-hidden="true"></i></span>
            <span class="setup-role-text">
              <span class="setup-role-title">${labels.priestTitle}</span>
              <span class="setup-role-desc">${labels.priestDesc}</span>
            </span>
          </button>

          <button type="button" class="setup-role-card${state.role === 'congregation' ? ' is-selected' : ''}"
            data-onboard-role="congregation" role="radio" aria-checked="${state.role === 'congregation'}">
            <span class="setup-role-icon"><i class="fa-solid fa-people-group" aria-hidden="true"></i></span>
            <span class="setup-role-text">
              <span class="setup-role-title">${labels.faithfulTitle}</span>
              <span class="setup-role-desc">${labels.faithfulDesc}</span>
            </span>
          </button>
        </div>

        <div class="setup-lang" role="radiogroup" aria-label="${labels.langLabel}">${languageButtons}</div>
        <p class="setup-footnote">${labels.footnote}</p>
      </div>
    `;
  }

  /** Ferme la fenêtre de configuration. */
  hideSetupOverlay() {
    if (typeof document === 'undefined') return;
    const overlay = document.getElementById('setup-overlay');
    if (overlay) overlay.remove();
  }

  /** Enregistre le rôle choisi et termine la configuration initiale. */
  completeSetup(role) {
    appState.set({ role, onboarded: true });
    this.hideSetupOverlay();
  }

  updateHeaderControls(state) {
    // Boutons de langue
    document.querySelectorAll('.lang-btn').forEach(btn => {
      const active = btn.dataset.lang === state.language;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-checked', String(active));
    });

    // Options de rôle
    document.querySelectorAll('.role-option').forEach(opt => {
      const active = opt.dataset.role === state.role;
      opt.classList.toggle('active', active);
      opt.setAttribute('aria-checked', String(active));
    });

    // Thème icône
    const themeBtn = document.getElementById('theme-toggle-btn');
    if (themeBtn) {
      themeBtn.innerHTML = state.theme === 'dark'
        ? '<i class="fa-solid fa-sun" aria-hidden="true"></i>'
        : '<i class="fa-solid fa-moon" aria-hidden="true"></i>';
      themeBtn.setAttribute('aria-label', state.theme === 'dark' ? 'Thème clair' : 'Thème sombre');
    }
  }

  updateBottomNav(state) {
    document.querySelectorAll('.bottom-nav-item').forEach(item => {
      const targetView = item.dataset.view;
      item.classList.toggle('active', targetView === state.currentView);
    });
  }

  render({ resetScroll = false, focusView = false } = {}) {
    const state = appState.getState();
    const currentDate = this.getCurrentDate();
    const dayInfo = LiturgicalEngine.getLiturgicalDayInfo(currentDate);

    const mainContainer = document.getElementById('main-viewport');
    if (!mainContainer) return;

    const scrollY = typeof window !== 'undefined' ? window.scrollY : 0;

    switch (state.currentView) {
      case 'home':
        UIRenderer.renderHome(mainContainer, state, dayInfo);
        break;

      case 'service_viewer':
        UIRenderer.renderServiceViewer(mainContainer, state, dayInfo);
        break;

      case 'daily_offices':
        UIRenderer.renderDailyOffices(mainContainer, state, dayInfo);
        break;

      case 'marriage_rite':
        UIRenderer.renderMarriageRite(mainContainer, state);
        break;

      case 'calendar':
        UIRenderer.renderCalendar(mainContainer, state, dayInfo);
        break;

      default:
        UIRenderer.renderHome(mainContainer, state, dayInfo);
    }

    // Ne remonter en haut que lors d'un vrai changement de vue.
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: resetScroll ? 0 : scrollY, behavior: 'instant' });
    }
    // Transférer le focus sur la nouvelle vue pour les lecteurs d'écran.
    if (focusView && typeof mainContainer.focus === 'function') {
      mainContainer.focus({ preventScroll: true });
    }
  }

  attachEventListeners() {
    // 1. Délégation globale des clics
    document.addEventListener('click', (e) => {
      const target = e.target.closest('[data-action], [data-view], [data-lang], [data-role], [data-onboard-role]');
      // `body[data-role]` est un hook CSS (thème rôle), pas un contrôle cliquable.
      // Sans cette garde, tout clic non géré empêche le comportement par défaut
      // (ex. soumission du formulaire de mariage).
      if (!target || target === document.body) return;

      // Changement de langue
      if (target.dataset.lang) {
        e.preventDefault();
        appState.setLanguage(target.dataset.lang);
        return;
      }

      // Changement de rôle (Prêtre vs Fidèle)
      if (target.dataset.role) {
        e.preventDefault();
        appState.setRole(target.dataset.role);
        return;
      }

      // Choix du rôle depuis la fenêtre de configuration initiale
      if (target.dataset.onboardRole) {
        e.preventDefault();
        this.completeSetup(target.dataset.onboardRole);
        return;
      }

      // Navigation vers une vue
      if (target.dataset.view) {
        e.preventDefault();
        appState.navigateTo(target.dataset.view);
        return;
      }

      // Actions spécifiques
      const action = target.dataset.action;
      if (!action) return;

      e.preventDefault();

      switch (action) {
        case 'open-service': {
          const serviceId = target.dataset.id;
          appState.openService(serviceId, 0);
          break;
        }

        case 'open-daily': {
          const office = target.dataset.office;
          appState.navigateTo('daily_offices', { activeServiceId: office });
          break;
        }

        case 'set-mode': {
          const mode = target.dataset.mode;
          appState.set({ serviceMode: mode });
          break;
        }

        case 'go-step': {
          const idx = parseInt(target.dataset.index, 10);
          appState.set({ activeStepIndex: idx });
          break;
        }

        case 'next-step': {
          const state = appState.getState();
          const service = state.activeServiceId === 'holy_communion' ? HOLY_COMMUNION_SERVICE : MORNING_WORSHIP_SERVICE;
          if (target.dataset.finish === 'true') {
            appState.navigateTo('home');
          } else if (state.activeStepIndex < service.sections.length - 1) {
            appState.set({ activeStepIndex: state.activeStepIndex + 1 });
          }
          break;
        }

        case 'prev-step': {
          const state = appState.getState();
          if (state.activeStepIndex > 0) {
            appState.set({ activeStepIndex: state.activeStepIndex - 1 });
          }
          break;
        }

        case 'toggle-theme': {
          appState.toggleTheme();
          break;
        }

        case 'font-decrease': {
          const state = appState.getState();
          if (state.fontSize === 'xlarge') appState.setFontSize('large');
          else if (state.fontSize === 'large') appState.setFontSize('normal');
          break;
        }

        case 'font-increase': {
          const state = appState.getState();
          if (state.fontSize === 'normal') appState.setFontSize('large');
          else if (state.fontSize === 'large') appState.setFontSize('xlarge');
          break;
        }

        case 'simulate-date': {
          const dateStr = target.dataset.date || null;
          appState.set({ simulatedDate: dateStr });
          break;
        }

        case 'open-setup': {
          this.showSetupOverlay({ firstRun: false });
          break;
        }

        case 'close-setup': {
          this.hideSetupOverlay();
          break;
        }

        case 'force-update': {
          this.forceAppUpdate();
          break;
        }
      }
    });

    // 2. Gestion de la soumission du compilateur de Mariage (Slide 12)
    document.addEventListener('submit', (e) => {
      if (e.target.id === 'marriage-compiler-form') {
        e.preventDefault();
        this.compileMarriageRite();
      }
    });

    // 3. Navigation au clavier (Flèches gauche/droite pour les étapes de culte)
    document.addEventListener('keydown', (e) => {
      const state = appState.getState();
      if (state.currentView !== 'service_viewer' || state.serviceMode !== 'stepper') return;

      const service = state.activeServiceId === 'holy_communion' ? HOLY_COMMUNION_SERVICE : MORNING_WORSHIP_SERVICE;

      if (e.key === 'ArrowRight' && state.activeStepIndex < service.sections.length - 1) {
        appState.set({ activeStepIndex: state.activeStepIndex + 1 });
      } else if (e.key === 'ArrowLeft' && state.activeStepIndex > 0) {
        appState.set({ activeStepIndex: state.activeStepIndex - 1 });
      }
    });
  }

  compileMarriageRite() {
    const state = appState.getState();
    const lang = state.language;
    const groomInput = document.getElementById('groom-name');
    const brideInput = document.getElementById('bride-name');
    // Les noms saisis par l'utilisateur sont échappés : ils ne doivent jamais
    // être interprétés comme du HTML (injection XSS).
    const groomName = escapeHtml(groomInput && groomInput.value ? groomInput.value.trim() : 'Jean');
    const brideName = escapeHtml(brideInput && brideInput.value ? brideInput.value.trim() : 'Marie');

    const vowsFormatElem = document.querySelector('input[name="vows_format"]:checked');
    const vowsFormat = vowsFormatElem ? vowsFormatElem.value : 'repeat_line_by_line';

    const symbolElem = document.querySelector('input[name="symbol_type"]:checked');
    const symbolType = symbolElem ? symbolElem.value : 'standard_ring';

    const data = MARRIAGE_RITE_DATA;
    const vowObj = data.vowsOptions[vowsFormat] || data.vowsOptions.repeat_line_by_line;
    const symbolObj = data.symbolOptions[symbolType] || data.symbolOptions.standard_ring;

    // Libellés de l'interface compilée (évite le français en dur en EN/SW).
    const riteLabels = {
      fr: { ready: 'PRÊT POUR LA CÉLÉBRATION', toGroom: '[Au Marié] :', toBride: '[À la Mariée] :', vows: 'Échange des Vœux', symbol: 'Bénédiction & Remise du Gage d’Alliance', with: 'à' },
      en: { ready: 'READY FOR THE CELEBRATION', toGroom: '[To the Groom]:', toBride: '[To the Bride]:', vows: 'Exchange of Vows', symbol: 'Blessing & Giving of the Wedding Ring', with: 'to' },
      sw: { ready: 'TAYARI KWA SHEREHE', toGroom: '[Kwa Bwana Arusi]:', toBride: '[Kwa Bibi Arusi]:', vows: 'Kubadilishana Ahadi', symbol: 'Baraka na Kupeana Pete ya Ndoa', with: 'kwa' }
    }[lang] || { ready: '', toGroom: '', toBride: '', vows: '', symbol: '', with: '' };

    const outputContainer = document.getElementById('compiled-marriage-output');
    if (!outputContainer) return;

    outputContainer.style.display = 'block';
    outputContainer.innerHTML = `
      <div class="compiled-rite-box" style="background-color: var(--bg-card); border: 2px solid var(--color-canonical-gold); border-radius: var(--radius-md); padding: clamp(14px, 4vw, 24px); box-shadow: var(--shadow-md); margin-top: 24px;">
        <div class="compiled-rite-header" style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 16px; border-bottom: 1px solid var(--border-color); padding-bottom: 10px;">
          <h3 style="font-size: clamp(17px, 4.4vw, 19px); font-weight: 800; line-height: 1.3; color: var(--color-canonical-gold);">
            <i class="fa-solid fa-ring" aria-hidden="true"></i> ${data.title[lang]} — ${groomName} & ${brideName}
          </h3>
          <span class="pill-tag" style="background-color: var(--color-canonical-gold); color: #111827; font-weight: 800;">${riteLabels.ready}</span>
        </div>

        <!-- 1. Consentement -->
        <div style="margin-bottom: 20px;">
          <h4 style="font-size: 15px; font-weight: 800; margin-bottom: 8px; color: var(--text-main);">${data.consent.title[lang]}</h4>
          <div class="liturgy-dialogue-flow">
            <div class="dialogue-card speaker-priest">
              <div class="sacred-content">
                <strong>${riteLabels.toGroom}</strong> ${groomName}, ${data.consent.dialogue[0][lang].replace('[À l\'Époux] : ', '').replace('[To the Groom]: ', '').replace('[Kwa Bwana Arusi]: ', '')}
              </div>
            </div>
            <div class="dialogue-card speaker-people">
              <div class="sacred-content"><strong>${groomName} :</strong> ${data.consent.dialogue[1][lang]}</div>
            </div>
            <div class="dialogue-card speaker-priest">
              <div class="sacred-content">
                <strong>${riteLabels.toBride}</strong> ${brideName}, ${data.consent.dialogue[2][lang].replace('[À l\'Épouse] : ', '').replace('[To the Bride]: ', '').replace('[Kwa Bibi Arusi]: ', '')}
              </div>
            </div>
            <div class="dialogue-card speaker-people">
              <div class="sacred-content"><strong>${brideName} :</strong> ${data.consent.dialogue[3][lang]}</div>
            </div>
          </div>
        </div>

        <!-- 2. Vœux -->
        <div style="margin-bottom: 20px;">
          <h4 style="font-size: 15px; font-weight: 800; margin-bottom: 8px; color: var(--text-main);">
            ${riteLabels.vows} (${vowObj.label[lang]})
          </h4>
          <div class="liturgy-dialogue-flow">
            <div class="dialogue-card speaker-people">
              <div class="sacred-content"><strong>${groomName} [${riteLabels.with} ${brideName}] :</strong> ${vowObj.groomVows[lang].replace('Moi...', `Moi ${groomName}...`).replace('I...', `I ${groomName}...`).replace('Mimi...', `Mimi ${groomName}...`)}</div>
            </div>
            <div class="dialogue-card speaker-people">
              <div class="sacred-content"><strong>${brideName} [${riteLabels.with} ${groomName}] :</strong> ${vowObj.brideVows[lang].replace('Moi...', `Moi ${brideName}...`).replace('I...', `I ${brideName}...`).replace('Mimi...', `Mimi ${brideName}...`)}</div>
            </div>
          </div>
        </div>

        <!-- 3. Symbole de l'Alliance -->
        <div style="margin-bottom: 20px;">
          <h4 style="font-size: 15px; font-weight: 800; margin-bottom: 8px; color: var(--text-main);">
            ${riteLabels.symbol} (${symbolObj.label[lang]})
          </h4>
          <div class="dialogue-card speaker-all">
            <div class="sacred-content">${symbolObj.formula[lang]}</div>
          </div>
        </div>

        <!-- 4. Bénédiction Nuptiale -->
        <div style="margin-bottom: 12px;">
          <h4 style="font-size: 15px; font-weight: 800; margin-bottom: 8px; color: var(--text-main);">${data.nuptialBlessing.title[lang]}</h4>
          <div class="dialogue-card speaker-priest">
            <div class="sacred-content" style="font-weight: 700;">${data.nuptialBlessing.content[lang]}</div>
          </div>
        </div>
      </div>
    `;

    outputContainer.scrollIntoView({ behavior: 'smooth' });
  }
}

// Initialisation au chargement du DOM
document.addEventListener('DOMContentLoaded', () => {
  window.anglicanApp = new AnglicanApp();
});
