/**
 * Gestionnaire d'État Réactif & Persistant (Offline-First)
 * Diocèse Anglican de Goma
 */

const STORAGE_KEY = 'anglican_liturgy_state_v1';

class AppState {
  constructor() {
    const saved = this.loadFromStorage();
    this.state = {
      language: saved.language || 'fr', // 'fr' | 'en' | 'sw'
      role: saved.role || 'congregation', // 'priest' | 'congregation'
      onboarded: saved.onboarded === true, // configuration initiale terminée
      currentView: 'home', // 'home' | 'service_viewer' | 'daily_offices' | 'marriage_rite' | 'calendar'
      activeServiceId: null, // 'morning_worship' | 'holy_communion' | 'office_morning' | 'office_evening' | 'litanies_rdc'
      activeStepIndex: 0,
      fontSize: saved.fontSize || 'normal', // 'normal' | 'large' | 'xlarge'
      theme: saved.theme || 'light', // 'light' | 'dark'
      simulatedDate: null, // null for today, or 'YYYY-MM-DD'
      serviceMode: 'stepper' // 'stepper' (step-by-step) | 'continuous' (full scroll)
    };
    this.listeners = [];
  }

  loadFromStorage() {
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      return data ? JSON.parse(data) : {};
    } catch (e) {
      console.warn('Storage unavailable:', e);
      return {};
    }
  }

  saveToStorage() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        language: this.state.language,
        role: this.state.role,
        onboarded: this.state.onboarded,
        fontSize: this.state.fontSize,
        theme: this.state.theme
      }));
    } catch (e) {
      console.warn('Could not save to storage:', e);
    }
  }

  getState() {
    return this.state;
  }

  set(partial) {
    this.state = { ...this.state, ...partial };
    this.saveToStorage();
    this.notify();
  }

  subscribe(listener) {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter(l => l !== listener);
    };
  }

  notify() {
    for (const listener of this.listeners) {
      try {
        listener(this.state);
      } catch (err) {
        console.error('State listener error:', err);
      }
    }
  }

  // Helpers
  setLanguage(lang) {
    if (['fr', 'en', 'sw'].includes(lang)) {
      this.set({ language: lang });
    }
  }

  setRole(role) {
    if (['priest', 'congregation'].includes(role)) {
      this.set({ role });
    }
  }

  toggleTheme() {
    const next = this.state.theme === 'dark' ? 'light' : 'dark';
    this.set({ theme: next });
  }

  setFontSize(size) {
    if (['normal', 'large', 'xlarge'].includes(size)) {
      this.set({ fontSize: size });
    }
  }

  openService(serviceId, step = 0) {
    this.set({
      currentView: 'service_viewer',
      activeServiceId: serviceId,
      activeStepIndex: step
    });
  }

  navigateTo(view, extra = {}) {
    this.set({
      currentView: view,
      ...extra
    });
  }
}

export const appState = new AppState();
