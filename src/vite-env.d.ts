/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Alternatief endpoint voor het contactformulier. Standaard /api/contact. */
  readonly VITE_CONTACT_ENDPOINT?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
