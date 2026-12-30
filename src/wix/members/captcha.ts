// reCAPTCHA for the member sign-in and sign-up forms (managed Astro, the built-in /api/auth routes).
//
// The site key is public, but it is the one registered for this site in Wix (dashboard → Settings →
// Member signup, or the headless app's reCAPTCHA key). It is NOT in this code: set
// PUBLIC_RECAPTCHA_SITE_KEY in the environment. Without a key the form shows no widget and sends
// no token; a site that requires one answers USER_CAPTCHA_REQUIRED and the form says so.
//
// The visitor solves the challenge themselves; nothing here solves or skips it.
import { fromAuthRoute, type LoginResult, type RawAuth } from "./auth-core";

export const RECAPTCHA_SITE_KEY: string = (import.meta.env.PUBLIC_RECAPTCHA_SITE_KEY as string | undefined) ?? "";

interface Grecaptcha {
  /** Calls back once the reCAPTCHA API is ready to render. Wix may already have loaded it. */
  ready?(callback: () => void): void;
  render(el: HTMLElement, options: { sitekey: string; callback: (token: string) => void; "expired-callback"?: () => void; "error-callback"?: () => void }): number;
  reset(widgetId?: number): void;
}

declare global {
  interface Window {
    grecaptcha?: Grecaptcha;
  }
}

let scriptPromise: Promise<Grecaptcha> | null = null;

/** Loads Google's reCAPTCHA script once and resolves with the global API. */
export function loadRecaptcha(): Promise<Grecaptcha> {
  if (!scriptPromise) {
    scriptPromise = new Promise<Grecaptcha>((resolve, reject) => {
      const existing = window.grecaptcha;
      const script = document.createElement("script");
      script.src = "https://www.google.com/recaptcha/api.js?render=explicit";
      script.async = true;
      script.onload = () => (window.grecaptcha ? resolve(window.grecaptcha) : reject(new Error("reCAPTCHA did not load")));
      script.onerror = () => reject(new Error("reCAPTCHA could not be reached"));
      if (!existing?.render) document.head.appendChild(script);
      else resolve(existing);
    }).then(
      (api) =>
        // render() before ready() fails silently, so wait for the API to finish starting up.
        new Promise<Grecaptcha>((resolve) => {
          if (typeof api.ready === "function") api.ready(() => resolve(api));
          else resolve(api);
        }),
    );
  }
  return scriptPromise;
}

/**
 * Sign in or sign up through the built-in auth routes with the visitor's reCAPTCHA token.
 * On SUCCESS the route returns the Wix authorization URL; the browser goes there and comes back to
 * returnTo, where the session cookie is written.
 */
export async function postWithCaptcha(
  mode: "login" | "register",
  email: string,
  password: string,
  recaptchaToken: string,
  returnTo: string,
): Promise<LoginResult> {
  const path = mode === "login" ? "/api/auth/login" : "/api/auth/signup";
  const res = await fetch(path, {
    method: "POST",
    headers: { Accept: "application/json", "Content-Type": "application/json" },
    body: JSON.stringify({ email, password, returnToUrl: returnTo, recaptchaToken }),
    credentials: "same-origin",
  });
  const json = (await res.json().catch(() => null)) as RawAuth | null;
  const result = fromAuthRoute(res.status, json);
  if (result.state === "SUCCESS" && result.redirectUrl) window.location.assign(result.redirectUrl);
  return result;
}
