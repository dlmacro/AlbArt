// Tiny safe wrapper around localStorage. The app only uses local storage to
// remember the user's agreement + lightweight UI preferences — never for
// tracking. All access is guarded so private-mode / blocked storage can't
// crash the app.
const CONSENT_KEY = "albart.consent.v1";

export function hasConsent() {
  try {
    return localStorage.getItem(CONSENT_KEY) === "accepted";
  } catch {
    return false;
  }
}

export function setConsent(accepted) {
  try {
    if (accepted) localStorage.setItem(CONSENT_KEY, "accepted");
    else localStorage.removeItem(CONSENT_KEY);
  } catch {
    /* storage unavailable — proceed without persisting */
  }
}
