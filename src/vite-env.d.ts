/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** reCAPTCHA v3 site key (publiek). */
  readonly VITE_RECAPTCHA_SITE_KEY?: string;
  /** Alternatief endpoint voor het contactformulier. Standaard /api/contact. */
  readonly VITE_CONTACT_ENDPOINT?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
