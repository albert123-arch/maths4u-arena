"use client";

import { useEffect, useRef, useState } from "react";
import { lessonLabel, linkedPresentation, modeLabel, nextPresentation, type PresentationLibrary, type Show } from "@/lib/presentation-model";
import styles from "./presentation-screen.module.css";

export function sessionHeaders(session: string) {
  return { "X-Presentation-Session": session };
}
// Keep the projector palette independent from both the site and lesson progress.
const showThemeKey = "maths4u_presentation_theme";
const showThemes = ["sea", "night", "chalk", "paper"];
function showTheme(session: string) {
  try {
    const saved = localStorage.getItem(showThemeKey);
    if (saved && showThemes.includes(saved)) return saved;
  } catch { /* Storage may be disabled on a shared device. */ }
  try {
    const previous = sessionStorage.getItem("arena.show.theme." + session);
    if (previous && showThemes.includes(previous)) return previous;
  } catch { /* Use the original deck palette. */ }
}

type Props = {
  library: PresentationLibrary;
  show: Show;
  open: (show: Show) => void;
  close: () => void;
  save: (show: Show) => void;
  denied: () => void;
};

// The player receives no account data. Only the host speaks to Arena.
export function PresentationShow({ library, show, open, close, save, denied }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const frame = useRef<HTMLIFrameElement>(null);
  const [blank, setBlank] = useState(false);
  const [message, setMessage] = useState("");
  const [loaded, setLoaded] = useState(false);
  const [slow, setSlow] = useState(false);
  const [failed, setFailed] = useState(false);
  const { item, mode, slide, question } = show;
  const next = nextPresentation(library.items, show);
  const actions = useRef({ open, close, save, denied, items: library.items });
  useEffect(() => { actions.current = { open, close, save, denied, items: library.items }; });
  useEffect(() => {
    if (loaded && !blank && !failed) frame.current?.focus();
  }, [loaded, blank, failed]);

  useEffect(() => {
    const modal = dialog.current!, player = frame.current!;
    modal.showModal();
    const controller = new AbortController();
    let ready = false;
    // A slow connection can deliver a valid lesson after the warning appears.
    const loading = window.setTimeout(() => setSlow(true), 15000);
    let clear = 0;
    function notify(text: string) {
      setMessage(text);
      window.clearTimeout(clear);
      clear = window.setTimeout(() => setMessage(""), 3500);
    }
    function receive(event: MessageEvent) {
      if (!player.contentWindow || event.source !== player.contentWindow || event.origin !== "null") return;
      const { type, value } = event.data ?? {};
      const actionsNow = actions.current;
      if (type === "error") { setFailed(true); return; }
      if (type === "ready" && !ready) {
        ready = true;
        setLoaded(true);
        window.clearTimeout(loading);
        const theme = showTheme(library.session);
        // The frame is opaque. Never send a session identifier to it.
        player.contentWindow.postMessage({ theme, slide, question }, "*");
        return;
      }
      if (!ready) return;
      if (type === "position" && Number.isInteger(value) && value > 0 && value < 1000) actionsNow.save({ item, mode, slide: value });
      if (type === "theme" && showThemes.includes(value)) {
        try { localStorage.setItem(showThemeKey, value); }
        catch {
          try { sessionStorage.setItem("arena.show.theme." + library.session, value); } catch { /* Optional */ }
        }
      }
      if (type === "home") actionsNow.close();
      if (type === "external") notify("External links are disabled during a private presentation.");
      if (type === "lesson" && typeof value === "string") {
        const target = linkedPresentation(actionsNow.items, item, value);
        if (target) actionsNow.open(target);
        else notify("This lesson is not in your library.");
      }
    }
    window.addEventListener("message", receive);
    const path = item.id + "/" + mode;
    if (item.archive) player.src = "/exam-archive/presentations/" + path;
    else fetch("/api/presentations/deck/" + path, {
      cache: "no-store", headers: sessionHeaders(library.session), signal: controller.signal,
    }).then(async response => {
      if (response.status === 404 || response.status === 403) return actions.current.denied();
      if (!response.ok) throw Error();
      const doc = await response.text();
      if (!controller.signal.aborted) player.srcdoc = doc;
    }).catch(() => { if (!controller.signal.aborted) setFailed(true); });
    return () => {
      controller.abort();
      window.clearTimeout(loading);
      window.clearTimeout(clear);
      window.removeEventListener("message", receive);
      modal.close();
    };
  }, [item, mode, slide, question, library.session]);

  return <dialog aria-label="Presentation" ref={dialog} className={styles.show} onCancel={e => { e.preventDefault(); close(); }}>
    <div className={styles.tools}>
      <button onClick={close}>← Contents</button>
      <span>{lessonLabel(item)}{mode !== "full" && " · " + modeLabel(item, mode)}</span>
      {next && <button onClick={() => open(next)}>
        {item.section === next.item.section && item.part ? "Next part" : "Next lesson"} →
      </button>}
      <button aria-pressed={blank} onClick={() => setBlank(!blank)}>{blank ? "Show" : "Blank screen"}</button>
    </div>
    <div className={styles.stage}>
      {!blank && (failed || !loaded) && <div className={styles.opening}>
        {failed ? <p role="alert">This lesson could not open. Try again or return to Contents.</p>
          : <p role="status">{slow ? "This lesson is taking longer than usual. You can wait or retry." : "Opening lesson…"}</p>}
        {(failed || slow) && <button onClick={() => open(show)}>Retry</button>}
      </div>}
      <iframe hidden={blank || failed} ref={frame} title={item.title} sandbox="allow-scripts" allow="fullscreen" referrerPolicy="no-referrer"/>
      {!!message && !blank && <div role="status" className={styles.message}>{message}</div>}
    </div>
  </dialog>;
}
