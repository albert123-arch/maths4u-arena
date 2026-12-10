"use client";

import { useEffect, useRef, useState } from "react";

export function useBoardDisplay() {
  const root = useRef<HTMLDivElement>(null);
  const [fullscreen, setFullscreen] = useState(false), [fullscreenError, setFullscreenError] = useState(false);

  useEffect(() => {
    const board = root.current;
    const sync = () => setFullscreen(!!board && document.fullscreenElement === board);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("fullscreenchange", sync);
    return () => {
      document.removeEventListener("fullscreenchange", sync);
      document.body.style.overflow = overflow;
      if (board && document.fullscreenElement === board) void document.exitFullscreen().catch(() => {});
    };
  }, []);

  async function exitFullscreen() {
    if (root.current && document.fullscreenElement === root.current) {
      await document.exitFullscreen().catch(() => {});
    }
  }

  async function toggleFullscreen() {
    setFullscreenError(false);
    try {
      if (fullscreen) await exitFullscreen();
      else if (root.current?.requestFullscreen) await root.current.requestFullscreen();
      else setFullscreenError(true);
    } catch { setFullscreenError(true); }
  }

  return { root, fullscreen, fullscreenError, toggleFullscreen, exitFullscreen };
}
