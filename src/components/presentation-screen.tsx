"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Button, Input, Select } from "./controls";
import { PresentationShow, sessionHeaders } from "./presentation-show";
import { lessonLabel, modeLabel, type PresentationLibrary, type PresentationChange,
  type PresentationItem, type PresentationMode, type Show } from "@/lib/presentation-model";
import styles from "./presentation-screen.module.css";

const lastKey = (session: string) => "arena.show.last." + session;
type ArchiveFlags = Pick<PresentationLibrary, "archive0580" | "archive0606" | "archive9231" | "archive9709">;
const sameArchive = (a: ArchiveFlags, b: ArchiveFlags | null) =>
  a.archive0580 === b?.archive0580 && a.archive0606 === b?.archive0606 &&
  a.archive9231 === b?.archive9231 && a.archive9709 === b?.archive9709;

function readLast(library: PresentationLibrary) {
  try {
    const previous = JSON.parse(sessionStorage.getItem(lastKey(library.session)) || "null");
    const item = library.items.find(x => x.id === previous?.id && x.revision === previous.revision);
    if (item && Number.isInteger(previous.slide) && previous.slide > 0 && previous.slide < 1000) {
      const mode: PresentationMode = previous.mode ?? (previous.short ? "short" : "full");
      if (item.modes.includes(mode)) return { item, mode, slide: Number(previous.slide) };
    }
  } catch { /* Storage is optional. */ }
  return null;
}
function Pin({ filled }: { filled: boolean }) {
  return <svg aria-hidden="true" width="19" height="22" viewBox="0 0 20 24" stroke="currentColor" strokeWidth="1.6"
    fill={filled ? "currentColor" : "none"}><path d="M4 3h12v18l-6-4-6 4z" strokeLinejoin="round"/></svg>;
}

function CourseMark({ course }: { course: string }) {
  return <svg viewBox="0 0 174 100" aria-hidden="true" className={styles.art}>
    {course === "9709 P1" ? <>
      <path className={styles.axis} d="M6 83h161M36 96V4"/>
      <path className={styles.amber} d="M36 83 96 38V83Z"/>
      <path d="M12 12A75 75 0 0 1 110 95M36 83 96 38M88 83v-8h8M56 83q0-7-4-12"/>
      <circle cx="96" cy="38" r="3" fill="currentColor"/><text x="61" y="77">θ</text>
    </> : course === "9709 P2 & P3" ? <>
      <path className={styles.axis} d="M6 81H168M47 96V5"/>
      <path d="M8 77C32 75 54 71 76 61S119 29 131 7"/>
      <circle cx="47" cy="71" r="3" fill="currentColor"/><text x="64" y="35">y = eˣ</text>
    </> : course === "9709 M" ? <>
      <path className={styles.axis} d="M8 84H168M22 94V8"/>
      <path className={styles.amber} d="M22 84 66 30H112L148 84Z"/>
      <path d="M22 84 66 30H112L148 84"/><path strokeDasharray="4 4" d="M66 30V84M112 30V84"/>
      <text x="7" y="20">v</text><text x="158" y="98">t</text>
    </> : course === "9709 S1" ? <>
      <path className={styles.amber} d="M87 84V14C99 14 106 29 114 48V84Z"/>
      <path d="M3 84C66 84 57 14 87 14S108 84 171 84"/><path className={styles.axis} d="M3 84H171M87 7V92"/>
    </> : course === "9231 FP1" ? <>
      <path className={styles.amber} d="M12 73 65 43 161 61 108 91Z"/>
      <path className={styles.axis} strokeDasharray="4 4" d="M86 66 151 78M86 66 46 89"/>
      <path d="M86 66V9m-5 8 5-8 5 8M86 66l40 7-8-6m8 6-10 3M86 66 58 82l5-9m-5 9 10 1"/>
      <path d="M86 57l9 2v9"/><text x="96" y="19">n</text>
    </> : course === "9231 FP2" ? <>
      <path className={styles.amber} d="M56 81V62Q100 79 136 30V81Z"/>
      <path className={styles.axis} d="M7 81H168M34 96V4"/>
      <path d="M14 12Q73 127 157 6"/><text x="87" y="45">∫</text>
    </> : course === "9231 FM" ? <>
      <path className={styles.axis} d="M12 84H164M22 93V7"/>
      <path d="M22 84Q87-49 152 84" strokeDasharray="5 4"/>
      <path d="M22 84L49 29l2 12m-2-12-11 5"/><circle className={styles.amber} cx="87" cy="17.5" r="6"/>
    </> : course === "9231 FS" ? <>
      <path className={styles.axis} d="M10 81H166M28 96V5"/>
      <path className={styles.amber} d="M28 81V16C63 16 66 61 104 72V81Z"/>
      <path d="M28 16C63 16 66 61 104 72Q129 79 162 79"/>
    </> : course === "0606" ? <>
      <path className={styles.axis} d="M9 61H164M38 98V5"/><path d="M39 98C43 66 48 40 154 13"/><text x="88" y="62">log x</text>
    </> : <>
      <path className={styles.amber} d="M86 94 19 29 52 8 86 25Z"/><path d="M86 94 153 29 120 8 86 25"/>
      <path strokeDasharray="4 4" d="M86 1V99"/>
    </>}
  </svg>;
}

function RoomAccess({ room, save, close }: {
  room: NonNullable<PresentationLibrary["room"]>; close: () => void;
  save: (change: PresentationChange) => Promise<boolean>;
}) {
  const modal = useRef<HTMLDialogElement>(null);
  const [until, setUntil] = useState(room.enabled ? room.expires ?? "" : "");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(false);
  useEffect(() => {
    const dialog = modal.current!;
    dialog.showModal();
    return () => dialog.close();
  }, []);
  async function apply(change: PresentationChange) {
    setBusy(true);
    const ok = await save(change);
    setError(!ok);
    setBusy(false);
    if (ok) close();
  }
  return <dialog ref={modal} aria-labelledby="panel-title" className={styles.panel} onCancel={close}>
    <div className={styles.flex}>
      <h2 id="panel-title">Room 301 access</h2>
      <Button variant="text" onClick={close}>Close</Button>
    </div>
    <p>Room 301 can open and present every lesson in this library. Only you can pin a lesson or change access.</p>
    {!room.bound ? <p>No classroom account linked.</p> :
        <form onSubmit={e => { e.preventDefault(); void apply({ type: "room", enabled: true, expires: until || null }); }}>
          <label>Access ends · Tashkent time (optional)
            <Input type="datetime-local" value={until} onChange={e => setUntil(e.target.value)}/></label>
          <div className={styles.actions}>
            <Button variant="primary" disabled={busy}>{room.enabled ? "Save access" : "Allow access"}</Button>
            {room.enabled && <Button type="button" disabled={busy}
              onClick={() => void apply({ type: "room", enabled: false, expires: null })}>Revoke access</Button>}
          </div>
        </form>}
    {error && <p role="alert">Access was not updated. Check the expiry time and try again.</p>}
  </dialog>;
}

export function PresentationScreen({ session }: { session: string }) {
  const [library, setLibrary] = useState<PresentationLibrary>();
  const [selected, select] = useState("");
  const [chapter, setChapter] = useState(0);
  const [query, search] = useState("");
  const [last, setLast] = useState<Show | null>(null);
  const [show, setShow] = useState<Show | null>(null);
  const [settings, setSettings] = useState(false);
  const [issue, setIssue] = useState("");
  const [blocked, setBlocked] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const current = useRef(0);
  const archive = useRef<ArchiveFlags | null>(null);
  const [viewerKey, setViewerKey] = useState(0);
  const denied = useCallback(() => {
    setBlocked(true);
    setShow(null);
    setLibrary(undefined);
    try { sessionStorage.removeItem(lastKey(session)); } catch { /* Optional */ }
    window.location.reload();
  }, [session]);

  useEffect(() => {
    let pending: AbortController | undefined;
    let sequence = 0;
    async function load() {
      const seq = ++sequence;
      pending?.abort();
      const controller = new AbortController();
      pending = controller;
      // Classroom browsers may have AbortController but neither static AbortSignal helper.
      // Keep the access heartbeat short, allowing extra time for the initial catalogue.
      const timeout = window.setTimeout(() => controller.abort(), current.current ? 6000 : 12000);
      const read = (action: string) => fetch("/api/presentations/" + action, {
        cache: "no-store", headers: sessionHeaders(session),
        signal: controller.signal,
      });
      try {
        if (current.current) {
          const ping = await read("active");
          if (controller.signal.aborted || seq !== sequence) return;
          if (ping.status === 404 || ping.status === 403) return denied();
          if (!ping.ok) throw Error();
          const state = await ping.json();
          if (controller.signal.aborted || seq !== sequence) return;
          if (!sameArchive(state, archive.current)) return denied();
          if (state.revision === current.current) {
            root.current?.removeAttribute("data-covered");
            return;
          }
        }
        const res = await read("library");
        if (controller.signal.aborted || seq !== sequence) return;
        if (res.status === 404 || res.status === 403) return denied();
        if (!res.ok) throw Error();
        const data: PresentationLibrary = await res.json();
        if (controller.signal.aborted || seq !== sequence || data.revision < current.current) return;
        if (!current.current) {
          const saved = readLast(data);
          setLast(saved);
          const pinned = data.items.find(item => item.id === data.pinnedId);
          const initial = pinned ?? saved?.item ?? data.items[0];
          select(initial.course);
          setChapter(initial.chapterNumber);
        }
        if (current.current && !sameArchive(data, archive.current)) return denied();
        archive.current = { archive0580: data.archive0580, archive0606: data.archive0606,
          archive9231: data.archive9231, archive9709: data.archive9709 };
        current.current = data.revision;
        setLibrary(data);
        setIssue("");
        root.current?.removeAttribute("data-covered");
      } catch {
        if (seq === sequence) {
          current.current = 0;
          setLibrary(undefined);
          setShow(null);
          setSettings(false);
          setIssue("Could not verify access. Reconnecting…");
        }
      } finally {
        window.clearTimeout(timeout);
        if (pending === controller) pending = undefined;
      }
    }
    const cover = () => { sequence++; pending?.abort(); root.current?.setAttribute("data-covered", ""); };
    const resume = () => { if (!document.hidden) void load(); else cover(); };
    void load();
    const heartbeat = window.setInterval(() => { if (!document.hidden) void load(); }, 15000);
    document.addEventListener("visibilitychange", resume);
    window.addEventListener("pagehide", cover);
    window.addEventListener("pageshow", resume);
    return () => {
      sequence++;
      pending?.abort();
      clearInterval(heartbeat);
      document.removeEventListener("visibilitychange", resume);
      window.removeEventListener("pagehide", cover);
      window.removeEventListener("pageshow", resume);
    };
  }, [session, denied]);

  if (blocked) return <p>Access unavailable.</p>;
  if (!library) return <p role="status">{issue || "Opening your presentations…"}</p>;
  const data = library;
  const courseItems = data.items.filter(item => item.course === selected);
  const chapters = [...new Map(courseItems.map(item => [item.chapterNumber, item.chapter])).entries()];
  const chapterIndex = chapters.findIndex(([number]) => number === chapter);
  const chapterItems = courseItems.filter(item => item.chapterNumber === chapter);
  const pinned = data.items.find(item => item.id === data.pinnedId);
  const suggested = pinned ?? chapterItems.find(item => item.id === last?.item.id) ?? chapterItems[0];
  const course = data.courses.find(([code]) => selected === code)!;
  const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const results = !terms.length ? chapterItems : data.items.filter(item => {
    const name = data.courses.find(([code]) => code === item.course)?.[1];
    const text = [item.course, name, item.chapter, item.section, lessonLabel(item), item.focus,
      item.archive && "Exam Archive", ...item.modes.map(mode => modeLabel(item, mode))].join(" ").toLowerCase();
    return terms.every(q => text.includes(q));
  });
  function play(lesson: Show) {
    setSettings(false);
    select(lesson.item.course);
    setChapter(lesson.item.chapterNumber);
    setViewerKey(previous => previous + 1);
    setShow(lesson);
  }
  function remember(value: Show) {
    setLast(value);
    const { id, revision } = value.item;
    try { sessionStorage.setItem(lastKey(session), JSON.stringify({ id, revision, mode: value.mode, slide: value.slide })); }
    catch { /* In-memory resume still works. */ }
  }
  async function save(change: PresentationChange) {
    try {
      const response = await fetch("/api/presentations/library", {
        method: "POST", cache: "no-store", headers: { ...sessionHeaders(session), "Content-Type": "application/json" },
        body: JSON.stringify({ ...change, revision: data.revision }),
      });
      if (response.status === 404 || response.status === 403) denied();
      if (!response.ok) return false;
      const updated: PresentationLibrary = await response.json();
      current.current = updated.revision;
      setLibrary(updated);
      setIssue("");
      return true;
    } catch { return false; }
  }
  function choose(code: string) {
    select(code);
    setChapter(data.items.find(item => item.course === code)!.chapterNumber);
    search("");
  }
  function start(item: PresentationItem, mode: PresentationMode = "full") { play({ item, mode, slide: 0 }); }

  return <div ref={root} className={styles.library} lang="en">
    <aside>
      <div className={styles.eyebrow}>Private library · {data.items.length} lessons</div>
      <h1>Presentations</h1>
      <Input type="search" aria-label="Search presentations" placeholder="Find a number or topic" value={query} onChange={e => search(e.target.value)}/>
      <div className={styles.caption}>Contents</div>
      <nav aria-label="Presentation courses">
        {data.courses.map(([code,name]) => <button key={code} aria-current={!terms.length && selected === code} onClick={() => choose(code)}>
          <span>{code.slice(0,4)}</span>{name}
        </button>)}
      </nav>
      <Select aria-label="Course" value={selected} onChange={e => choose(e.target.value)}>
        {data.courses.map(([code,name]) => <option key={code} value={code}>
          {code} · {name.replace("Further Pure Mathematics", "Further Pure")}
        </option>)}
      </Select>
      {data.room && <div className={styles.manage}>
        <button onClick={() => setSettings(true)}>Room 301 <span>{data.room.enabled ? "Access on" : "Access off"}</span></button>
      </div>}
    </aside>
    <section className={styles.contents}>
      <div className={styles.flex}>
        <div>
          <div className={styles.eyebrow}>{terms.length ? "All courses" : course[0]} · {results.length} {results.length === 1 ? "lesson" : "lessons"}</div>
          <h2>{terms.length ? "Search results" : course[1]}</h2>
        </div>
        {!terms.length && <CourseMark course={selected}/>}
      </div>
      {!terms.length && <>
        {chapters.length > 1 && <div className={styles.chapters}>
          <Button aria-label="Previous chapter" disabled={chapterIndex === 0} onClick={() => setChapter(chapters[chapterIndex-1][0])}>←</Button>
          <div className={styles.chapterPicker}>
            <span aria-hidden="true">{String(chapter).padStart(2, "0")} · {chapters[chapterIndex][1]}</span>
            <Select aria-label="Chapter" value={chapter} onChange={e => setChapter(Number(e.target.value))}>
              {chapters.map(([number, name]) => <option key={number} value={number}>
                {String(number).padStart(2, "0")} · {name}
              </option>)}
            </Select>
          </div>
          <Button aria-label="Next chapter" disabled={chapterIndex === chapters.length-1} onClick={() => setChapter(chapters[chapterIndex+1][0])}>→</Button>
        </div>}
        <div className={styles.feature}>
          <div>
            <div className={styles.eyebrow}>{pinned ? "Pinned" : "Quick start"} · {suggested.course}</div>
            <strong>{lessonLabel(suggested)}</strong>
          </div>
          <Button variant="primary" onClick={() => start(suggested)}>Start show</Button>
        </div>
        {last && <button className={styles.resume} onClick={() => play(last)}>
          Resume {last.item.course} · {last.item.section}{last.item.part && " · Part " + last.item.part}{last.mode !== "full" && " · " + modeLabel(last.item, last.mode)} · Question {last.slide} →
        </button>}
      </>}
      {!!issue && <p role="alert">{issue}</p>}
      {!results.length && <p role="status">No matching presentations. Try a course code or a topic number.</p>}
      {results.map((item, i) => {
        const pinned = item.id === data.pinnedId;
        return <div key={item.id}>
          {(item.course !== results[i-1]?.course || item.chapterNumber !== results[i-1]?.chapterNumber) && (terms.length > 0 || chapters.length === 1) &&
            <h3>{terms.length ? item.course + " · " : ""}{String(item.chapterNumber).padStart(2,"0")} · {item.chapter}</h3>}
          <div className={styles.row}>
            <button className={styles.start} onClick={() => start(item)} aria-label={"Start " + lessonLabel(item)}>
              <b className={/^\d/.test(item.section) ? undefined : styles.review}>{item.section}</b>
              <span>{item.title}
                {(item.part || item.focus || item.archive) && <small>{[item.part && "Part " + item.part, item.focus,
                  item.archive && "Exam Archive"].filter(Boolean).join(" · ")}</small>}
              </span>
              <svg aria-hidden="true" width="36" height="36" viewBox="0 0 36 36"><circle cx="18" cy="18" r="17" stroke="currentColor" fill="none"/>
                <path fill="currentColor" d="M15 12v12l9-6Z"/></svg>
            </button>
            {item.modes.length > 1 && <div className={styles.modes}>
              {item.modes.slice(1).map(mode => <Button key={mode} aria-label={lessonLabel(item) + " · " + modeLabel(item, mode)}
                onClick={() => start(item, mode)}>{modeLabel(item, mode)}</Button>)}
            </div>}
            {data.room && <button className={styles.pin} aria-pressed={pinned} title={pinned ? "Unpin lesson" : "Pin lesson"}
              aria-label={(pinned ? "Unpin " : "Pin ") + lessonLabel(item)} onClick={async () => {
                if (!await save({ type: "pin", id: pinned ? null : item.id })) setIssue("Could not save this pin. Refresh and try again.");
              }}><Pin filled={pinned}/></button>}
          </div>
        </div>;
      })}
    </section>
    {settings && data.room && <RoomAccess room={data.room} close={() => setSettings(false)} save={save}/>}
    {show && <PresentationShow key={viewerKey} library={data} show={show} open={play} close={() => setShow(null)} save={remember} denied={denied}/>}
  </div>;
}
