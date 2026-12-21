/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Public origin of the site, e.g. https://example.vercel.app (see docs/DEPLOYMENT.md). */
  readonly VITE_SITE_URL?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
