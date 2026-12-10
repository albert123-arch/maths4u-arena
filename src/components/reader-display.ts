"use client";

import { createContext, useEffect, useEffectEvent, useLayoutEffect, useRef, useState, useSyncExternalStore, type RefObject } from "react";

const preferenceKey = "arena.reader-display.v1";
const preferenceEvent = "arena:reader-display";
const defaults = "00";
let devicePreference: string | undefined;

function readPreference() {
  if (devicePreference !== undefined) return devicePreference;
  try { return localStorage.getItem(preferenceKey) ?? defaults; }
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

function savePreference(focus: boolean, hideContents: boolean) {
  const value = (focus ? "1" : "0") + (hideContents ? "1" : "0");
  try { localStorage.setItem(preferenceKey, value); devicePreference = undefined; }
  catch { devicePreference = value; }
  window.dispatchEvent(new Event(preferenceEvent));
}

type ReadingPosition = { y: number; anchor?: Element; top?: number };

export function useReaderDisplay(enabled: boolean, content: RefObject<HTMLDivElement | null>) {
  const preference = useSyncExternalStore(subscribe, readPreference, () => defaults);
  const [screen, setScreen] = useState<"normal" | "fullscreen" | "fallback">("normal");
  const focusPreference = enabled && preference[0] === "1";
  const hideContents = enabled && preference[1] === "1";
  const focused = enabled && (focusPreference || screen !== "normal");
  const position = useRef<ReadingPosition>(null);
  const ownsFullscreen = useRef(false);

  function rememberPosition() {
    const root = content.current;
    const bounds = root?.getBoundingClientRect();
    const y = window.scrollY;
    const anchor = y && bounds ? document.elementsFromPoint(bounds.left + bounds.width / 2, Math.min(160, innerHeight / 2))
      .find(node => node !== root && root?.contains(node)) : undefined;
    position.current = { y, anchor, top: anchor?.getBoundingClientRect().top };
  }

  useLayoutEffect(() => {
    const previous = position.current;
    if (!previous) return;
    position.current = null;
    const anchor = previous.anchor;
    const top = anchor?.isConnected && previous.top !== undefined
      ? window.scrollY + anchor.getBoundingClientRect().top - previous.top : previous.y;
    window.scrollTo({ top, behavior: "instant" });
  }, [focused, hideContents, screen]);

  function toggleContents() {
    rememberPosition();
    savePreference(focusPreference, !hideContents);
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
    savePreference(!focused, hideContents);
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

  return { focused, hideContents, screen, toggleContents, toggleFocus, enterFullscreen, exitFullscreen };
}

export const ReaderDisplayContext = createContext<ReturnType<typeof useReaderDisplay> | null>(null);
