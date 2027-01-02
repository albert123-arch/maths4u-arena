"use client";
/* eslint-disable @next/next/no-location-assign-relative-destination -- Discard account state on logout. */
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Actor } from "@/lib/security";
import type { Locale } from "@/lib/locale";
import { authHref, authReturnAt } from "@/lib/auth-navigation";
import { api, useLocale } from "./ui";
import { Button, Input } from "./controls";
import { ThemePicker } from "./theme-picker";
import type { LanguagePair } from "@/lib/public-page-model";
import { ViewBanner, ViewButton } from "./view-controls";
import { useView } from "./view-state";
import type { ViewLens } from "@/lib/request-view";
import { SiteLanguages } from "./site-languages";
import { isStageSeven } from "@/lib/stage-seven-navigation";

export function SiteHeader({ actor, path, hidden, publicPage, languagePair, accountLanguage, changeLanguage, viewChanged, examArchive, presentations }: { actor: Actor | null; path: string; hidden: boolean; publicPage: boolean; languagePair?: LanguagePair; accountLanguage: Locale; changeLanguage: (lang: Locale) => void; viewChanged: (lens: ViewLens | null) => void; examArchive?: boolean; presentations?: boolean }) {
  const lens = useView();
  const { lang, t: translate } = useLocale(), [open, setOpen] = useState(false);
  const [guestDestination, setGuestDestination] = useState<string | null>(null);
  const authReturn = guestDestination ?? (publicPage && path !== "/" ? languagePair?.[lang] ?? path : null);
  const root = useRef<HTMLElement>(null), toggle = useRef<HTMLButtonElement>(null), account = useRef<HTMLDetailsElement>(null);
  const admin = actor?.roles.some(r => r.role === "ADMIN"), teacher = admin || actor?.roles.some(r => r.role === "TEACHER");
  const student = !!actor && !teacher;
  const t = translate;
  const navigation = [
    ["/", t("Главная", "Home")],
    ["/courses", t("Курсы", "Courses")],
    ["/lessons", "Interactive Lessons"],
    ["/practice", "Practice"],
    ["/library", t("Банк задач", "Question bank")],
    ...(examArchive && actor?.status === "ACTIVE" && !lens ? [["/exam-archive", t("Архив экзаменов", "Exam Archive")]] : []),
    ...(presentations && actor && !lens ? [["/presentations", "Presentations"]] : []),
    ["/search", t("Поиск", "Search")],
  ];
  const showLanguages = publicPage || ["/login", "/register", "/recover"].includes(path);
  const initials = actor?.displayName.trim().split(/\s+/).filter(Boolean).slice(0, 2).map(n => n[0]).join("").toUpperCase();
  function close() { setOpen(false); if (account.current) account.current.open = false; }
  useEffect(() => {
    function key(e: KeyboardEvent) { if (e.key !== "Escape") return; if (account.current?.open) { account.current.open = false; account.current.querySelector("summary")?.focus(); } else if (toggle.current?.getAttribute("aria-expanded") === "true") { setOpen(false); toggle.current.focus(); } }
    function outside(e: PointerEvent) { if (!root.current?.contains(e.target as Node)) { setOpen(false); if (account.current) account.current.open = false; } }
    document.addEventListener("keydown", key); document.addEventListener("pointerdown", outside);
    return () => { document.removeEventListener("keydown", key); document.removeEventListener("pointerdown", outside); };
  }, []);
  return <header className="topbar" data-student={student || undefined} data-teacher={teacher || undefined} hidden={hidden} ref={root}><ViewBanner changed={viewChanged} returnTo={publicPage ? path : undefined} /><div className="topbar-inner">
    <Link className="brand" href="/" onClick={close}><span className="brand-symbol" aria-hidden="true">m</span>Maths4U<span className="badge beta-badge">BETA</span></Link>
    <Button variant="text" className="mobile-nav-toggle" ref={toggle} aria-expanded={open} aria-controls="site-navigation" onClick={() => { setOpen(v => !v); if (account.current) account.current.open = false; }}><span aria-hidden="true">{open ? "×" : "☰"}</span>{t("Меню", "Menu")}</Button>
    <nav id="site-navigation" className="nav" data-open={open} aria-label={t("Основная навигация", "Main navigation")}>
      {navigation.map(([href, label]) => <Link key={href} href={href}
        aria-current={path === href || href !== "/" && path.startsWith(href + "/") ? "page" : undefined}
        prefetch={href === "/lessons" || href === "/practice" || href === "/exam-archive" || href === "/presentations" ? false : undefined} onClick={close}>{label}</Link>)}
      {showLanguages && <SiteLanguages className="mobile-locale" languagePair={languagePair} onNavigate={close} />}
    </nav>
    <div className="account">{showLanguages && <SiteLanguages className="desktop-locale" languagePair={languagePair} onNavigate={close} />}<details className="discovery-account" ref={account} onToggle={e => {
      if (!e.currentTarget.open) return;
      setOpen(false);
      if (!actor) setGuestDestination(authReturnAt(window.location));
    }} onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget as Node | null)) e.currentTarget.open = false; }}>
      <summary aria-label={t("Меню аккаунта", "Account menu")}>{actor ? <><span className="student-avatar" aria-hidden="true">{initials}</span><span className="header-account-name">{actor.displayName.split(" ")[0]}</span></> : <><svg className="account-icon" viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.7"><circle cx="12" cy="8" r="3.5"/><path d="M4 21v-2a8 8 0 0 1 16 0v2"/></svg><span className="header-account-name">{t("Аккаунт", "Account")}</span><span className="header-account-chevron" aria-hidden="true">⌄</span></>}</summary>
      <div className="discovery-account-links" onClick={e => { if ((e.target as HTMLElement).closest("a")) close(); }}>
        {actor ? <>
          <Link href="/student">{t("Моё обучение", "My learning")}</Link>
          <Link href="/student/assignments">{t("Задания", "Assignments")}</Link>
          <Link href="/student/progress">{t("Прогресс", "Progress")}</Link>
          <Link href="/student/notebook">{t("Блокнот", "Notebook")}</Link>
          <Link href="/bookmarks">{t("Сохранённые вопросы", "Saved questions")}</Link>
          {teacher && <>
            <Link href="/teacher">{t("Кабинет учителя", "Teacher Dashboard")}</Link>
            <Link href="/teacher/classes">{t("Мои классы", "My Classes")}</Link>
          </>}
          {admin && !lens && <>
            <Link href="/admin">{t("Управление", "Administration")}</Link>
            <div className="account-view-tools">
              <ViewButton role="STUDENT" next="/">View as student</ViewButton>
              <ViewButton role="TEACHER" next="/">View as teacher</ViewButton>
            </div>
          </>}
          <details className="account-settings" onToggle={e => {
            if (e.currentTarget.open) e.currentTarget.scrollIntoView({ block: "nearest" });
          }}>
            <summary>{t("Настройки", "Settings")}</summary>
            {!isStageSeven(path) && <fieldset className="account-language" disabled={!!lens}><legend>{t("Язык аккаунта", "Account language")}</legend>{(["en", "ru"] as const).map(value =>
              <label key={value}><Input type="radio" name="account-language" value={value} checked={accountLanguage === value} onChange={() => changeLanguage(value)} />{value === "en" ? "English" : "Русский"}</label>)}</fieldset>}
            <fieldset className="view-form-fields" disabled={!!lens}><ThemePicker /></fieldset>
            <Link href="/access">{t("Мой доступ", "My access")}</Link>
          </details>
          <Button variant="text" onClick={async () => { await api("auth/logout", "POST"); window.location.assign("/login"); }}>{t("Выйти", "Sign out")}</Button>
        </> : <>
          <Link href={authHref("login", authReturn)}>{t("Войти", "Sign in")}</Link>
          <Link href={authHref("register", authReturn)}>{t("Создать аккаунт", "Create account")}</Link>
          <ThemePicker />
        </>}
      </div>
    </details></div>
  </div></header>;
}
