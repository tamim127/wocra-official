/// <reference types="astro/client" />

interface ImportMetaEnv {
  readonly PUBLIC_DATA_SOURCE?: 'local' | 'wix';
  readonly PUBLIC_SITE_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
