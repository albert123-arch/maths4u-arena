"use client";

import { createContext, useEffect, useEffectEvent, useId, useLayoutEffect, useRef, useState, useSyncExternalStore, type RefObject } from "react";

const preferenceKey = "arena.reader-display.v1";
const preferenceEvent = "arena:reader-display";
// Preserve the sidebar setting saved by the Stage 7 pilot.
const courseKey = "arena.stage7.reader-display.v1";
const standaloneKey = "arena.notes.reader-display.v1";
const defaults = "00";
const devicePreferences = new Map<string, string>();

function readPreference(key = preferenceKey) {
  const devicePreference = devicePreferences.get(key);
  if (devicePreference !== undefined) return devicePreference;
  try { return localStorage.getItem(key) ?? defaults; }
  catch { return defaults; }
}

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(preferenceEvent, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(preferenceEvent, callback);
  };
}

function savePreference(focus: boolean, hideContents: boolean, key = preferenceKey) {
  const value = (focus ? "1" : "0") + (hideContents ? "1" : "0");
  try { localStorage.setItem(key, value); devicePreferences.delete(key); }
  catch { devicePreferences.set(key, value); }
  window.dispatchEvent(new Event(preferenceEvent));
}

type ReadingPosition = { y: number; anchor?: Element; top?: number; inset?: number };

function visibleInset(root: HTMLElement) {
  const header = document.querySelector(".topbar")?.getBoundingClientRect().height ?? 0;
  const nav = root.querySelector(".square-nav");
  if (!nav) return header;
  const tabs = nav.getBoundingClientRect();
  if (getComputedStyle(nav).position === "sticky") return header + tabs.height;
  return tabs.top <= header + 8 ? Math.max(header, tabs.bottom) : header;
}

export function useReaderDisplay(enabled: boolean, content: RefObject<HTMLDivElement | null>, layout?: "course" | "standalone") {
  const contentsId = useId();
  const [board, setBoard] = useState(false);
  const key = layout === "course" ? courseKey : layout === "standalone" ? standaloneKey : preferenceKey;
  const preference = useSyncExternalStore(subscribe, () => readPreference(key), () => defaults);
  const [screen, setScreen] = useState<"normal" | "fullscreen" | "fallback">("normal");
  const focusPreference = enabled && (layout ? board : preference[0] === "1");
  const hideContents = enabled && preference[1] === "1";
  const focused = enabled && (focusPreference || screen !== "normal");
  const position = useRef<ReadingPosition>(null);
  const ownsFullscreen = useRef(false);

  function rememberPosition() {
    const root = content.current;
    const bounds = root?.getBoundingClientRect();
    const y = window.scrollY;
    const inset = layout && root ? visibleInset(root) : undefined;
    const probe = inset === undefined ? 160 : inset + 24;
    const anchor = (y || (layout && focused)) && bounds ? document.elementsFromPoint(bounds.left + bounds.width / 2, Math.min(probe, innerHeight / 2))
      .find(node => node !== root && root?.contains(node)) : undefined;
    position.current = { y, anchor, top: anchor?.getBoundingClientRect().top, inset };
  }

  useLayoutEffect(() => {
    const previous = position.current;
    if (!previous) return;
    position.current = null;
    const anchor = previous.anchor;
    const insetChange = previous.inset !== undefined && content.current ? visibleInset(content.current) - previous.inset : 0;
    const top = anchor?.isConnected && anchor.getClientRects().length && previous.top !== undefined
      ? window.scrollY + anchor.getBoundingClientRect().top - previous.top - insetChange : previous.y;
    window.scrollTo({ top, behavior: "instant" });
  }, [focused, hideContents, screen, content]);

  function toggleContents() {
    rememberPosition();
    savePreference(!layout && focusPreference, !hideContents, key);
  }

  async function exitFullscreen() {
    rememberPosition();
    if (document.fullscreenElement === document.documentElement) {
      try { await document.exitFullscreen(); } catch { position.current = null; }
    } else {
      setScreen("normal");
    }
  }

  function toggleFocus() {
    rememberPosition();
    if (layout) setBoard(!focused);
    else savePreference(!focused, hideContents);
    if (screen !== "normal") void exitFullscreen();
  }

  async function enterFullscreen() {
    rememberPosition();
    try {
      if (!document.documentElement.requestFullscreen || !document.fullscreenEnabled) {
        setScreen("fallback");
        return;
      }
      ownsFullscreen.current = true;
      await document.documentElement.requestFullscreen();
    } catch {
      ownsFullscreen.current = false;
      setScreen("fallback");
    }
  }

  const fullscreenChanged = useEffectEvent(() => {
    if (document.fullscreenElement === document.documentElement) setScreen("fullscreen");
    else if (ownsFullscreen.current || screen === "fullscreen") {
      ownsFullscreen.current = false;
      if (!position.current) rememberPosition();
      setScreen("normal");
    }
  });
  const onEscape = useEffectEvent((event: KeyboardEvent) => {
    if (event.key !== "Escape" || event.defaultPrevented) return;
    if (event.target instanceof Element && event.target.closest("dialog[open], [data-lesson-glossary-popup]")) return;
    if (document.fullscreenElement === document.documentElement || screen !== "normal") {
      event.preventDefault();
      void exitFullscreen();
    } else if (focused) {
      event.preventDefault();
      toggleFocus();
    }
  });

  useEffect(() => {
    if (!enabled) return;
    document.addEventListener("fullscreenchange", fullscreenChanged);
    document.addEventListener("keydown", onEscape);
    return () => {
      document.removeEventListener("fullscreenchange", fullscreenChanged);
      document.removeEventListener("keydown", onEscape);
      if (ownsFullscreen.current && document.fullscreenElement === document.documentElement) {
        void document.exitFullscreen().catch(() => {});
      }
    };
  }, [enabled]);

  return { contentsId, toolbar: !!layout, standalone: layout === "standalone", focused, hideContents, screen, toggleContents, toggleFocus, enterFullscreen, exitFullscreen };
}

export const ReaderDisplayContext = createContext<ReturnType<typeof useReaderDisplay> | null>(null);
