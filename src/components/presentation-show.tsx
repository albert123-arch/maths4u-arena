"use client";

import { useEffect, useRef, useState } from "react";
import { lessonLabel, type PresentationLibrary, type Show } from "@/lib/presentation-model";
import styles from "./presentation-screen.module.css";

export function sessionHeaders(session: string) {
  return { "X-Presentation-Session": session };
}
function themeKey(session: string) { return "arena.show.theme." + session; }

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
  const [failed, setFailed] = useState(false);
  const { item, short, slide } = show;
  const siblings = library.items.filter(x => x.course === item.course && x.chapter === item.chapter);
  const next = siblings[siblings.findIndex(x => x.id === item.id) + 1];
  const actions = useRef({ open, close, save, denied, siblings, next });
  useEffect(() => { actions.current = { open, close, save, denied, siblings, next }; });
  useEffect(() => {
    if (loaded && !blank && !failed) frame.current?.focus();
  }, [loaded, blank, failed]);

  useEffect(() => {
    const modal = dialog.current!, player = frame.current!;
    modal.showModal();
    const controller = new AbortController();
    let ready = false;
    const loading = window.setTimeout(() => setFailed(true), 15000);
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
        let theme;
        try { theme = sessionStorage.getItem(themeKey(library.session)); } catch { /* Optional */ }
        // The frame is opaque. Never send a session identifier to it.
        player.contentWindow.postMessage({ theme, slide }, "*");
        return;
      }
      if (!ready) return;
      if (type === "position" && Number.isInteger(value) && value > 0 && value < 1000) actionsNow.save({ item, short, slide: value });
      if (type === "theme" && ["sea", "night", "chalk", "paper"].includes(value)) {
        try { sessionStorage.setItem(themeKey(library.session), value); } catch { /* Optional */ }
      }
      if (type === "home") actionsNow.close();
      if (type === "external") notify("External links are disabled during a private presentation.");
      if (type === "next") {
        if (actionsNow.next) actionsNow.open({ item: actionsNow.next, short: false, slide: 0 });
        else actionsNow.close();
      }
      if (type === "lesson" && typeof value === "string") {
        const match = /^#lesson-(\d+)(-short)?$/.exec(value);
        const target = match && actionsNow.siblings[Number(match[1]) - 1];
        if (match && target && (!match[2] || target.hasShort)) actionsNow.open({ item: target, short: !!match[2], slide: 0 });
        else notify("This lesson is not in your library.");
      }
    }
    window.addEventListener("message", receive);
    fetch("/api/presentations/deck/" + item.id + (short ? "/short" : "/full"), {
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
  }, [item, short, slide, library.session]);

  return <dialog aria-label="Presentation" ref={dialog} className={styles.show} onCancel={e => { e.preventDefault(); close(); }}>
    <div className={styles.tools}>
      <button onClick={close}>← Contents</button>
      <span>{lessonLabel(item)}{short ? " · 40 min" : ""}</span>
      {next && <button onClick={() => open({ item: next, short: false, slide: 0 })}>
        {item.section === next.section ? "Next part" : "Next lesson"} →
      </button>}
      <button aria-pressed={blank} onClick={() => setBlank(!blank)}>{blank ? "Show" : "Blank screen"}</button>
    </div>
    <div className={styles.stage}>
      {!blank && (failed ? <p role="alert">This lesson could not open. Return to Contents and check the file version.</p>
        : !loaded && <p role="status">Opening lesson…</p>)}
      <iframe hidden={blank || failed} ref={frame} title={item.title} sandbox="allow-scripts" allow="fullscreen" referrerPolicy="no-referrer"/>
      {!!message && !blank && <div role="status" className={styles.message}>{message}</div>}
    </div>
  </dialog>;
}
