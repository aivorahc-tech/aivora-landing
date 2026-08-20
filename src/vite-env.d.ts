/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Where the CTAs hand off to the product. Defaults to production. */
  readonly VITE_APP_URL?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
