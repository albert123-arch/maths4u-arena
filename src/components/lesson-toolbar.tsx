"use client";

import type { ReactNode, RefObject } from "react";
import type { StudyLesson } from "@/lib/study-lesson-model";
import type { useReaderDisplay } from "./reader-display";
import { Button, ButtonLink } from "./controls";
import { useLocale } from "./ui";
import styles from "./lesson-toolbar.module.css";
import studyStyles from "./lesson-study.module.css";

type Display = ReturnType<typeof useReaderDisplay>;

function Icon({ path }: { path: string }) {
  return <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={path} />
  </svg>;
}

export function CloseSidebar({ display }: { display: Display }) {
  const { t } = useLocale();
  const label = t("Закрыть боковую панель", "Close sidebar");
  return <Button variant="text" className={styles.close} title={label} aria-label={label}
    aria-controls={display.contentsId} onClick={display.toggleContents}>
    <Icon path="M6 6l12 12M6 18 18 6" />
  </Button>;
}

export function ChaptersButton({ display, closeMenu }: { display: Display; closeMenu?: () => void }) {
  const { t } = useLocale();
  const label = display.standalone
    ? display.hideContents ? t("Показать меню", "Show sidebar") : t("Скрыть меню", "Hide sidebar")
    : display.hideContents ? t("Показать главы", "Show chapters") : t("Скрыть главы", "Hide chapters");
  return <Button className={styles.chapters} onClick={() => { closeMenu?.(); display.toggleContents(); }} title={label} aria-label={label}
    aria-expanded={!display.hideContents} aria-controls={display.contentsId}>
    <Icon path={"M3 4h18v16H3zM9 4v16 " + (display.hideContents ? "M13 9l3 3-3 3" : "M16 9l-3 3 3 3")} />
    <span>{label}</span>
  </Button>;
}

export function LessonMenu({ menu, display, title, links, revision, children }: {
  menu: RefObject<HTMLDialogElement | null>; display: Display; title: string;
  links: ReactNode; revision?: string; children?: ReactNode;
}) {
  const { t } = useLocale();
  return <dialog ref={menu} className={studyStyles.lessonMenu} aria-label={t("Содержание урока", "Lesson menu")}
    onClick={event => {
      if (event.target === event.currentTarget || (event.target instanceof Element && event.target.closest("a"))) event.currentTarget.close();
    }}>
    <div>
      <header><strong>{title}</strong><Button onClick={() => menu.current?.close()}>{t("Закрыть", "Close")}</Button></header>
      <nav className={studyStyles.menuTabs} aria-label={t("Разделы урока", "Lesson activities")}>{links}</nav>
      {children}
      <div className={studyStyles.menuActions}>
        {!display.focused && <ChaptersButton display={display} closeMenu={() => menu.current?.close()} />}
        <Button onClick={() => { menu.current?.close(); display.toggleFocus(); }}>
          {display.focused ? t("Выйти из режима доски", "Exit board") : t("Режим доски", "Board")}
        </Button>
        <Button onClick={() => {
          menu.current?.close();
          if (display.screen === "normal") void display.enterFullscreen();
          else void display.exitFullscreen();
        }}>
          {display.screen === "normal" ? t("На весь экран", "Fullscreen") : t("Свернуть", "Exit fullscreen")}
        </Button>
        {revision && <ButtonLink href={revision} className={studyStyles.revisionLink}>Quick revision sheet (A4)</ButtonLink>}
      </div>
    </div>
  </dialog>;
}

export function LessonToolbar({ display, menu, number, active, note, sections, anchors, children }: {
  display: Display; menu: RefObject<HTMLDialogElement | null>; number?: string;
  active?: string; note?: string; sections?: StudyLesson["sections"]; anchors?: string[]; children: ReactNode;
}) {
  const { t } = useLocale();
  const board = display.focused;
  const lessonLabel = [t("Урок", "Lesson"), number].filter(Boolean).join(" ");
  const changeMode = board ? t("Выйти из режима доски", "Exit board") : t("Режим доски", "Board");
  const stops = [...(sections?.map(section => section.id) ?? ["notes"]), ...(anchors ?? ["examples", "practice", "challenge", "review"])];
  const index = stops.indexOf((active === "notes" && sections ? note : active) ?? "");
  const previous = stops[index - 1], next = stops[index + 1];
  function goTo(id: string) {
    if (location.hash === "#" + id) document.getElementById(id)?.scrollIntoView({ block: "start" });
    else location.hash = id;
  }
  return <>
    {!board && <><ChaptersButton display={display} />{children}</>}
    <div className={styles.tools} data-board-tools={board || undefined}>
      <Button className={styles.menu} title={t("Содержание урока", "Lesson menu")} aria-label={number ? lessonLabel + " · " + t("Содержание урока", "Lesson menu") : t("Содержание урока", "Lesson menu")}
        aria-haspopup="dialog" onClick={() => menu.current?.showModal()}>
        <Icon path="M8 6h13M8 12h13M8 18h13M3 6h.5M3 12h.5M3 18h.5" />
        <span>{board ? t("Меню", "Menu") : lessonLabel}</span>
      </Button>
      {board && active && <>
        <Button title={t("Предыдущий раздел", "Previous section")} aria-label={t("Предыдущий раздел", "Previous section")}
          disabled={!previous} onClick={() => goTo(previous)}>
          <Icon path="m5 15 7-7 7 7" />
        </Button>
        <Button title={t("Следующий раздел", "Next section")} aria-label={t("Следующий раздел", "Next section")}
          disabled={!next} onClick={() => goTo(next)}>
          <Icon path="m5 9 7 7 7-7" />
        </Button>
      </>}
      <Button className={styles.board} variant={board ? "outline" : "primary"} title={changeMode}
        aria-label={changeMode} onClick={display.toggleFocus}>
        <Icon path={board ? "M6 6l12 12M6 18 18 6" : "M2 4h20M4 4v12h16V4M12 16v4m-4 1 4-2 4 2"} />
        <span>{board ? t("Выход", "Exit") : changeMode}</span>
      </Button>
    </div>
  </>;
}
