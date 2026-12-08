/**
 * Écran de démarrage animé (couche web).
 *
 * Android ne sait pas jouer un GIF via le splash natif
 * (`windowSplashScreenAnimatedIcon` n'accepte qu'un AnimatedVectorDrawable).
 * On affiche donc ce calque dès l'ouverture du WebView :
 *   - si `assets/splash.gif` existe  -> le GIF est joué tel quel ;
 *   - sinon                           -> le logo officiel « respire ».
 *
 * Le splash est retiré dès le premier rendu de l'application, avec une durée
 * minimale d'affichage et un délai de sécurité pour ne jamais bloquer l'UI.
 */

const GIF_PATH = 'assets/splash.gif';
const MIN_VISIBLE_MS = 800;
const MAX_VISIBLE_MS = 3500;
const FADE_MS = 450;

let startedAt = 0;
let dismissed = false;

function prefersReducedMotion() {
  return typeof window !== 'undefined'
    && typeof window.matchMedia === 'function'
    && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function isDisabled() {
  try {
    return new URLSearchParams(window.location.search).has('nosplash');
  } catch (error) {
    return false;
  }
}

/** Tente de charger le GIF ; en cas d'absence, le logo animé reste affiché. */
function loadGif(media, splash) {
  if (prefersReducedMotion()) return;

  const probe = new Image();
  probe.onload = () => {
    if (dismissed || !media.isConnected) return;
    media.src = GIF_PATH;
    media.classList.add('is-gif');
    splash.classList.add('is-gif');
  };
  probe.onerror = () => {
    // Pas de GIF : on garde le logo (animation CSS).
  };
  probe.src = GIF_PATH;
}

export function initSplash() {
  if (typeof document === 'undefined') return;

  const splash = document.getElementById('app-splash');
  if (!splash) return;

  startedAt = typeof performance !== 'undefined' ? performance.now() : Date.now();

  if (isDisabled()) {
    splash.remove();
    dismissed = true;
    return;
  }

  const media = document.getElementById('app-splash-media');
  if (media) loadGif(media, splash);

  // Filet de sécurité : le splash ne doit jamais rester bloqué.
  window.setTimeout(() => dismissSplash(), MAX_VISIBLE_MS);
}

export function dismissSplash() {
  if (typeof document === 'undefined' || dismissed) return;

  const splash = document.getElementById('app-splash');
  if (!splash) {
    dismissed = true;
    return;
  }

  const now = typeof performance !== 'undefined' ? performance.now() : Date.now();
  const elapsed = now - startedAt;
  const wait = Math.max(0, MIN_VISIBLE_MS - elapsed);
  dismissed = true;

  window.setTimeout(() => {
    splash.classList.add('is-leaving');
    if (prefersReducedMotion()) {
      splash.remove();
      return;
    }
    const remove = () => splash.remove();
    splash.addEventListener('transitionend', remove, { once: true });
    // Repli si `transitionend` ne se déclenche pas (onglet en arrière-plan…).
    window.setTimeout(remove, FADE_MS + 120);
  }, wait);
}

// Auto-initialisation : le splash est visible dans le HTML, on gère juste sa sortie.
if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initSplash, { once: true });
  } else {
    initSplash();
  }
}
