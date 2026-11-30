/// <reference types="vite/client" />

declare const __APP_VERSION__: string;
declare const __GIT_COMMIT__: string;
declare const __GIT_BRANCH__: string;
declare const __BUILD_TIME__: string;
declare const __DEPLOY_ENV__: string;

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
