export interface ConsentPreferences {
  version: 1;
  necessary: true;
  functional: boolean;
  analytics: false;
  updatedAt: string;
}

export const CONSENT_STORAGE_KEY = 'lofcik_consent_v1';
export const FUNCTIONAL_KEYS = ['lofcik_saved_v1', 'lofcik_doc_checklist_v1'] as const;

export function readConsent(): ConsentPreferences | null {
  try {
    const raw = localStorage.getItem(CONSENT_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<ConsentPreferences>;
    if (parsed && parsed.version === 1 && typeof parsed.functional === 'boolean') {
      return {
        version: 1,
        necessary: true,
        functional: parsed.functional,
        analytics: false,
        updatedAt: typeof parsed.updatedAt === 'string' ? parsed.updatedAt : new Date().toISOString(),
      };
    }
    return null;
  } catch {
    return null;
  }
}

export function hasConsentChoice(): boolean {
  return readConsent() !== null;
}

/**
 * Functional storage (compare list & checklist persistence) is active when the user
 * granted functional consent. Returns false only if explicitly declined or not yet chosen.
 */
export function canStoreFunctional(): boolean {
  const consent = readConsent();
  return consent?.functional === true;
}

export function clearFunctionalStorage(): void {
  try {
    FUNCTIONAL_KEYS.forEach((key) => localStorage.removeItem(key));
  } catch {
    // Ignore storage errors
  }
}

export function saveConsent(functional: boolean): ConsentPreferences {
  const prefs: ConsentPreferences = {
    version: 1,
    necessary: true,
    functional,
    analytics: false,
    updatedAt: new Date().toISOString(),
  };

  try {
    localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(prefs));
  } catch {
    // Ignore storage quota errors
  }

  if (!functional) {
    clearFunctionalStorage();
  }

  window.dispatchEvent(new CustomEvent('lofcik:consent-change', { detail: prefs }));
  return prefs;
}
