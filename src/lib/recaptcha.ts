declare global {
  interface Window {
    grecaptcha?: {
      ready: (cb: () => void) => void;
      execute: (siteKey: string, options: { action: string }) => Promise<string>;
    };
  }
}

export const RECAPTCHA_SITE_KEY = import.meta.env.VITE_RECAPTCHA_SITE_KEY as
  | string
  | undefined;

let loader: Promise<void> | null = null;

/** Laadt het reCAPTCHA v3-script één keer, pas wanneer het nodig is. */
function loadScript(siteKey: string) {
  if (loader) return loader;

  loader = new Promise<void>((resolve, reject) => {
    if (window.grecaptcha) {
      resolve();
      return;
    }

    const script = document.createElement("script");
    script.src = `https://www.google.com/recaptcha/api.js?render=${encodeURIComponent(siteKey)}`;
    script.async = true;
    script.defer = true;
    script.onload = () => resolve();
    script.onerror = () => {
      loader = null;
      reject(new Error("reCAPTCHA kon niet geladen worden"));
    };
    document.head.appendChild(script);
  });

  return loader;
}

/** Haalt een verse reCAPTCHA-token op voor deze actie. */
export async function getRecaptchaToken(action: string): Promise<string> {
  if (!RECAPTCHA_SITE_KEY) {
    throw new Error("VITE_RECAPTCHA_SITE_KEY ontbreekt");
  }

  await loadScript(RECAPTCHA_SITE_KEY);

  const grecaptcha = window.grecaptcha;
  if (!grecaptcha) throw new Error("reCAPTCHA niet beschikbaar");

  await new Promise<void>((resolve) => grecaptcha.ready(resolve));
  return grecaptcha.execute(RECAPTCHA_SITE_KEY, { action });
}
