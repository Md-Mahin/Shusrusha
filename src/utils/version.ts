export type BuildInfo = {
  version: string;
  commit: string;
  branch: string;
  buildTime: string;
  environment: string;
  deployedAtFormatted: string;
};

// Safe access to build constants injected by Vite define
const rawVersion = typeof __APP_VERSION__ !== "undefined" ? __APP_VERSION__ : "1.2.0";
const rawCommit = typeof __GIT_COMMIT__ !== "undefined" ? __GIT_COMMIT__ : "local";
const rawBranch = typeof __GIT_BRANCH__ !== "undefined" ? __GIT_BRANCH__ : "main";
const rawBuildTime = typeof __BUILD_TIME__ !== "undefined" ? __BUILD_TIME__ : new Date().toISOString();
const rawEnv = typeof __DEPLOY_ENV__ !== "undefined" ? __DEPLOY_ENV__ : "development";

function formatBuildTime(isoStr: string): string {
  try {
    const d = new Date(isoStr);
    return d.toLocaleString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      timeZoneName: "short"
    });
  } catch {
    return isoStr;
  }
}

export const BUILD_INFO: BuildInfo = {
  version: rawVersion,
  commit: rawCommit,
  branch: rawBranch,
  buildTime: rawBuildTime,
  environment: rawEnv,
  deployedAtFormatted: formatBuildTime(rawBuildTime),
};

/**
 * Initializes DevTools inspection utilities:
 * 1. Attaches `window.__SHUSRUSHA_BUILD__` and `window.APP_VERSION`
 * 2. Emits styled deployment badge in DevTools Console
 */
export function initVersionInspection(): void {
  if (typeof window === "undefined") return;

  // 1. Global inspector hooks for DevTools Console
  window.__SHUSRUSHA_BUILD__ = BUILD_INFO;
  window.APP_VERSION = BUILD_INFO.version;
  window.GIT_COMMIT = BUILD_INFO.commit;

  // 2. High-contrast console banner
  const isProd = BUILD_INFO.environment === "production";
  const envColor = isProd ? "#087F68" : "#D97706";

  console.log(
    `%c 🩺 শুশ্রূষা (Shusrusha) %c v${BUILD_INFO.version} %c ${BUILD_INFO.commit} `,
    "background: #087F68; color: white; font-weight: bold; padding: 4px 8px; border-radius: 4px 0 0 4px; font-size: 11px;",
    "background: #172D2A; color: #5EEAD4; font-weight: bold; padding: 4px 8px; font-size: 11px;",
    `background: #E5F5EF; color: ${envColor}; font-weight: bold; padding: 4px 8px; border-radius: 0 4px 4px 0; font-size: 11px;`
  );

  console.log(
    `%c[Deploy Inspection]%c Environment: %c${BUILD_INFO.environment}%c | Branch: %c${BUILD_INFO.branch}%c | Built: %c${BUILD_INFO.deployedAtFormatted}`,
    "color: #087F68; font-weight: bold;",
    "color: #64748B;",
    "color: #087F68; font-weight: bold;",
    "color: #64748B;",
    "color: #172D2A; font-weight: bold;",
    "color: #64748B;",
    "color: #172D2A; font-weight: 600;"
  );
  console.log(
    `%c💡 Type %cwindow.__SHUSRUSHA_BUILD__%c in console to inspect full deploy payload.`,
    "color: #94A3B8; font-size: 10px;",
    "color: #087F68; font-family: monospace; font-size: 10px; font-weight: bold;",
    "color: #94A3B8; font-size: 10px;"
  );
}
