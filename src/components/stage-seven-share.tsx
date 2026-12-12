"use client";

import { useState, useSyncExternalStore } from "react";
import { QRCodeSVG } from "qrcode.react";
import { symmetrySections } from "@/lib/stage-seven-navigation";
import { Button, Input, Select } from "./controls";
import { useLocale } from "./ui";
import styles from "./stage-seven-navigation.module.css";

const subscribe = () => () => {};
const browserOrigin = () => window.location.origin;
const initialOrigin = () => "";

export function StageSevenShare({ path, questionPath, questionNumber }: { path: string; questionPath?: string; questionNumber?: number }) {
  const { t } = useLocale();
  const origin = useSyncExternalStore(subscribe, browserOrigin, initialOrigin);
  const [section, setSection] = useState("practice");
  const [feedback, setFeedback] = useState("");
  const [qr, setQr] = useState(false);
  const url = origin + (questionPath ?? path + "#" + section);
  return <details className={styles.share}>
    <summary>{questionPath ? t("Ссылка на задание", "Share this question") + " " + questionNumber : t("Поделиться уроком", "Share lesson")}</summary>
    <div>
      {!questionPath && <label>{t("Раздел урока", "Lesson section")}
        <Select value={section} onChange={event => { setSection(event.target.value); setFeedback(""); }}>
          <option value="notes">{t("Конспект", "Notes")}</option>
          {path.endsWith("/lower-0862-s7-polygons-symmetry") && symmetrySections.slice(1).map(item =>
            <option key={item.id} value={item.id}>{t(item.ru, item.en)}</option>)}
          <option value="examples">{t("Примеры", "Examples")}</option>
          <option value="practice">{t("Практика", "Practice")}</option>
          <option value="challenge">{t("Задачи", "Exam")}</option>
          <option value="review">{t("Повторение", "Review")}</option>
        </Select>
      </label>}
      <label>{t("Прямая ссылка", "Direct link")}<Input readOnly value={url} onFocus={event => event.currentTarget.select()} /></label>
      <div className={styles.actions}>
        <Button disabled={!origin} onClick={async () => {
          try {
            await navigator.clipboard.writeText(url);
            setFeedback(t("Ссылка скопирована", "Link copied"));
          } catch { setFeedback(t("Выделите и скопируйте ссылку из поля.", "Select and copy the link from the field.")); }
        }}>{t("Копировать ссылку", "Copy link")}</Button>
        <Button disabled={!origin} aria-pressed={qr} onClick={() => setQr(value => !value)}>{qr ? t("Скрыть QR-код", "Hide QR code") : t("Показать QR-код", "Show QR code")}</Button>
      </div>
      <span role="status">{feedback}</span>
      {qr && origin && <QRCodeSVG value={url} size={192} marginSize={4} role="img" title={t("QR-код прямой ссылки", "Direct link QR code")} />}
    </div>
  </details>;
}

export function SymmetrySectionLinks({ sections }: { sections: readonly string[] }) {
  const { t } = useLocale();
  return <nav className={styles.sections} aria-label={t("Подтемы", "Symmetry topics")}>
    {symmetrySections.filter(section => sections.includes(section.id)).map(section => <a key={section.id} href={"#" + section.id}>
      <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" aria-hidden="true">
        {section.id === "regular" && <path d="M16 3 28.36 12 23.64 26.53H8.36L3.64 12Z" />}
        {section.id === "mirror" && <><path d="M5 16 16 5 27 16 16 27Z" /><path d="M16 1V31" strokeDasharray="2.5 2" /></>}
        {section.id === "rotation" && <><path d="M16 10 21 21H11Z" /><path d="M4 14a12 12 0 1 1 8 13M14 30l-2-3 4-2" /></>}
      </svg>{t(section.ru, section.en)}
    </a>)}
  </nav>;
}
