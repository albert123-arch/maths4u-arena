"use client";

import { useState, useSyncExternalStore } from "react";
import { QRCodeSVG } from "qrcode.react";
import { symmetryLessonId, symmetrySections } from "@/lib/stage-seven-navigation";
import { puzzleStep } from "@/lib/stage7-puzzle-data";
import { Button, Input, Select } from "./controls";
import styles from "./stage-seven-navigation.module.css";

const subscribe = () => () => {};
const browserOrigin = () => window.location.origin;
const initialOrigin = () => "";
const challenges = [
  { id: "symmetry-trail", en: "Six challenges" },
  { id: "symmetry-week", en: "One week later" },
];
const fractionRoutes = [
  { id: "mixed", en: "1 · Mixed numbers" },
  { id: "multiply", en: "2 · Part of a part" },
  { id: "divide", en: "3 · How many measures?" },
  { id: "shortcuts", en: "Check a shortcut" },
  { id: "study-check-s7-fraction-jug", en: "Juice lab" },
  { id: "fraction-transfer", en: "Try on your own" },
  { id: "fraction-week", en: "One week later" },
];

export function FractionSectionLinks() {
  return <nav aria-label="Fraction routes" className={styles.routes}>
    {fractionRoutes.map(item => <a key={item.id} href={"#" + item.id}>{item.en}</a>)}
  </nav>;
}
const warmups = [symmetryLessonId + "-P01-0", symmetryLessonId + "-P03-0"];
const warmupLink = (index: number) => "?trail=symmetry&item=" + warmups[index] + "#practice";
const onTrail = () => new URLSearchParams(window.location.search).get("trail") === "symmetry";

export function SymmetryStart() {
  return <nav className={styles.actions} aria-label="Symmetry warm-up">
    <a className="ui-button ui-button--primary" href={warmupLink(0)}>1 · Find mirror lines</a>
    <a className="ui-button" href={warmupLink(1)}>2 · Turn the logo</a>
  </nav>;
}

export function SymmetryNext({ uid }: { uid: string }) {
  const active = useSyncExternalStore(subscribe, onTrail, () => false);
  if (!active || !warmups.includes(uid)) return null;
  return <p>{uid === warmups[0]
    ? <a className="ui-button ui-button--primary" href={warmupLink(1)}>Next challenge · 2 · Turn the logo →</a>
    : <a className="ui-button ui-button--primary" href="#study-check-s7-symmetry-fold">Next challenge · 3 · Test Sam’s fold →</a>}</p>;
}

export function StageSevenShare({ path, questionPath, questionNumber }: { path: string; questionPath?: string; questionNumber?: number }) {
  const investigation = puzzleStep(path.split("/").at(-1) ?? "");
  const origin = useSyncExternalStore(subscribe, browserOrigin, initialOrigin);
  const [section, setSection] = useState("practice");
  const [feedback, setFeedback] = useState("");
  const [qr, setQr] = useState(false);
  const url = origin + (questionPath ?? path + (section === "practice" ? "?start=practice" : "") + "#" + section);
  return <details className={styles.share}>
    <summary>{questionPath ? "Share this question " + questionNumber : "Share lesson"}</summary>
    <div>
      {!questionPath && <label>Lesson section
        <Select value={section} onChange={event => { setSection(event.target.value); setFeedback(""); }}>
          <option value="notes">Notes</option>
          {investigation >= 0 && <option value="puzzle-study">Puzzle investigation</option>}
          {investigation === 4 && <option value="puzzle-week">One week later</option>}
          {path.endsWith("/lower-0862-s7-calculating-fractions") && fractionRoutes.map(item =>
            <option key={item.id} value={item.id}>{item.en}</option>)}
          {path.endsWith("/lower-0862-s7-polygons-symmetry") && [...symmetrySections.slice(1), ...challenges].map(item =>
            <option key={item.id} value={item.id}>{item.en}</option>)}
          <option value="examples">Examples</option>
          <option value="practice">Practice</option>
          <option value="challenge">Exam</option>
          <option value="review">Review</option>
        </Select>
      </label>}
      <label>Direct link<Input readOnly value={url} onFocus={event => event.currentTarget.select()} /></label>
      <div className={styles.actions}>
        <Button disabled={!origin} onClick={async () => {
          try {
            await navigator.clipboard.writeText(url);
            setFeedback("Link copied");
          } catch { setFeedback("Select and copy the link from the field."); }
        }}>Copy link</Button>
        <Button disabled={!origin} aria-pressed={qr} onClick={() => setQr(value => !value)}>{qr ? "Hide QR code" : "Show QR code"}</Button>
      </div>
      <span role="status">{feedback}</span>
      {qr && origin && <QRCodeSVG value={url} size={192} marginSize={4} role="img" title="Direct link QR code" />}
    </div>
  </details>;
}

export function SymmetrySectionLinks({ sections }: { sections: readonly string[] }) {
  return <nav className={styles.sections} aria-label="Symmetry topics">
    {[...symmetrySections, ...challenges].filter(section => sections.includes(section.id)).map(section => <a key={section.id} href={"#" + section.id}>
      <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" aria-hidden="true">
        {section.id === "symmetry-trail" && <path d="M4 6H28V26H4ZM4 16H28M12 6V26M20 6V26" />}
        {section.id === "symmetry-week" && <path d="M5 7H27V27H5ZM5 13H27M10 3V10M22 3V10M11 19L15 23L21 16" />}
        {section.id === "regular" && <path d="M16 3 28.36 12 23.64 26.53H8.36L3.64 12Z" />}
        {section.id === "mirror" && <><path d="M5 16 16 5 27 16 16 27Z" /><path d="M16 1V31" strokeDasharray="2.5 2" /></>}
        {section.id === "rotation" && <><path d="M16 10 21 21H11Z" /><path d="M4 14a12 12 0 1 1 8 13M14 30l-2-3 4-2" /></>}
      </svg>{section.en}
    </a>)}
  </nav>;
}
