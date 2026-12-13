export const themeLabels = {
  system: "System",
  light: "Academic",
  dark: "Night",
  paper: "Paper",
  graphite: "Graphite",
} as const;
export type Theme = keyof typeof themeLabels;
export const themes = Object.keys(themeLabels) as Theme[];
export const themeCookie = "maths4u_theme";
const changeEvent = "maths4u-theme-change";
let activeTheme: Theme | undefined;

export function themeValue(value: unknown): Theme | undefined {
  return typeof value === "string" && Object.hasOwn(themeLabels, value) ? value as Theme : undefined;
}

// Shared by the static English and Russian layouts. Only constants enter this
// script. It must run before the body is painted, without waiting for React.
export const themeBeforePaint = "(function(){" +
  "var k=" + JSON.stringify(themeCookie) + ",allowed=" + JSON.stringify(themes) + ",v;" +
  "try{var c=document.cookie.match(/(?:^|;\\s*)" + themeCookie + "=([^;]*)/);v=c&&c[1]}catch(e){}" +
  "if(!allowed.includes(v)){try{v=localStorage.getItem(k)}catch(e){}}" +
  "if(allowed.includes(v)&&v!=='system')document.documentElement.dataset.theme=v;" +
  "else delete document.documentElement.dataset.theme;" +
  "})()";

function preference(): Theme | undefined {
  try {
    const cookie = document.cookie.split(";").map(c => c.trim()).find(c => c.startsWith(themeCookie + "="));
    const theme = themeValue(cookie?.slice(themeCookie.length + 1));
    if (theme) return theme;
  } catch { /* Cookies can be disabled independently of web storage. */ }
  try { return themeValue(localStorage.getItem(themeCookie)); }
  catch { return undefined; }
}

export function themeSnapshot(): Theme {
  return activeTheme ?? preference() ?? "system";
}

function apply(theme: Theme) {
  activeTheme = theme;
  if (theme === "system") delete document.documentElement.dataset.theme;
  else document.documentElement.dataset.theme = theme;
}

export function rememberTheme(theme: Theme) {
  apply(theme);
  try {
    document.cookie = `${themeCookie}=${theme}; Path=/; Max-Age=31536000; SameSite=Lax${location.protocol === "https:" ? "; Secure" : ""}`;
  } catch { /* Use local storage if available. */ }
  try { localStorage.setItem(themeCookie, theme); }
  catch { /* The choice still applies in this page. */ }
  window.dispatchEvent(new Event(changeEvent));
}

export function subscribeTheme(update: () => void) {
  // A storage event can arrive before the other tab's cookie cache updates.
  function sync(event: StorageEvent) {
    if (event.key !== themeCookie) return;
    apply(themeValue(event.newValue) ?? preference() ?? "system");
    update();
  }
  // Also handle restored pages and browsers that only allow cookies.
  function restore() {
    if (document.hidden) return;
    const saved = preference();
    if (saved && saved !== activeTheme) {
      apply(saved);
      update();
    }
  }
  window.addEventListener(changeEvent, update);
  window.addEventListener("storage", sync);
  window.addEventListener("pageshow", restore);
  document.addEventListener("visibilitychange", restore);
  // Another tab may have changed the theme between first paint and hydration.
  restore();
  return () => {
    window.removeEventListener(changeEvent, update);
    window.removeEventListener("storage", sync);
    window.removeEventListener("pageshow", restore);
    document.removeEventListener("visibilitychange", restore);
  };
}
