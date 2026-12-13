"use client";

import { createContext, useContext, useId, useSyncExternalStore, type ReactNode } from "react";
import { rememberTheme, subscribeTheme, themeLabels, themes, themeSnapshot, type Theme } from "@/lib/theme";

const Appearance = createContext<{ theme: Theme; formula: ReactNode }>({ theme: "system", formula: null });

export function InitialTheme({ theme, formula, children }: { theme: Theme; formula: ReactNode; children: ReactNode }) {
  const current = useSyncExternalStore(subscribeTheme, themeSnapshot, () => theme);
  return <Appearance.Provider value={{ theme: current, formula }}>{children}</Appearance.Provider>;
}

function Preview({ palette, formula }: { palette: Theme; formula: ReactNode }) {
  return <span className="theme-preview" data-palette={palette} aria-hidden="true">
    <span className="theme-formula">{formula}</span>
    <span className="theme-action">
      <svg width="16" height="12" viewBox="0 0 16 12" stroke="currentColor" strokeWidth="1.5" fill="none">
        <path d="M1 6h13m-5-5 5 5-5 5"/>
      </svg>
    </span>
    <svg className="theme-curve" viewBox="0 0 60 54" fill="none" stroke="currentColor">
      <path d="M2 44h56M30 50V3" opacity=".45"/>
      <path d="M5 6Q30 82 55 6" strokeWidth="2.6" strokeLinecap="round"/>
      <circle cx="47" cy="26.4" r="3.5" fill="currentColor" stroke="none"/>
    </svg>
  </span>;
}

export function ThemePicker() {
  const { theme, formula } = useContext(Appearance);
  const group = useId();
  return <fieldset className="theme-picker">
    <legend>Appearance</legend>
    <div>
      {themes.map(value => <label key={value} className={value === "system" ? "theme-auto" : undefined}>
        <input type="radio" name={group} value={value} checked={value === theme} onChange={() => rememberTheme(value)} />
        {value === "system"
          ? <svg className="theme-monitor" aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
              <rect x="2" y="3" width="20" height="14" rx="2"/><path d="M12 17v4M7 21h10"/>
              <path d="M12 6h7v8h-7z" fill="currentColor" stroke="none"/>
            </svg>
          : <Preview palette={value} formula={formula}/>}
        <span className="theme-name">{themeLabels[value]}</span>
        <svg className="theme-tick" aria-hidden="true" width="18" height="18" viewBox="0 0 18 18">
          <circle cx="9" cy="9" r="9" fill="var(--c-primary)"/>
          <path d="m5 9 2.6 2.6L13 6" stroke="var(--c-on-primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
        </svg>
      </label>)}
    </div>
  </fieldset>;
}
