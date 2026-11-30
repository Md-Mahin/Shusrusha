/// <reference types="vite/client" />

declare const __APP_VERSION__: string;
declare const __GIT_COMMIT__: string;
declare const __GIT_BRANCH__: string;
declare const __BUILD_TIME__: string;
declare const __DEPLOY_ENV__: string;

interface ImportMetaEnv {
  readonly VITE_CARTO_API_KEY?: string;
  readonly VITE_CARTO_TILE_URL?: string;
  readonly VITE_CARTO_VECTOR_STYLE_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

interface Window {
  __SHUSRUSHA_BUILD__?: {
    version: string;
    commit: string;
    branch: string;
    buildTime: string;
    environment: string;
    deployedAtFormatted: string;
  };
  APP_VERSION?: string;
  GIT_COMMIT?: string;
}
