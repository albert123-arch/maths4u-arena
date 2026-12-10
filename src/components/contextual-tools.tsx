"use client";

import Link from "next/link";
import { useContext, useRef, useState, type ReactNode } from "react";
import type { PresentationsDto } from "@/lib/presentations";
import { classroomQuestionHref } from "@/lib/classroom-presentation-model";
import { ActionButton, ActorContext, useLocale, useResource } from "./ui";
import { useTaskBasket } from "./task-basket";
import { useView } from "./view-state";
import styles from "./contextual-tools.module.css";

export function useStaffTools() {
  const actor = useContext(ActorContext), lens = useView();
  const admin = !lens && !!actor?.roles.some(role => role.role === "ADMIN");
  return { admin, teacher: admin || (!lens && !!actor?.roles.some(role => role.role === "TEACHER")) };
}

function ToolsMenu({ label, children, onOpen }: { label: string; children: ReactNode; onOpen?: () => void }) {
  const details = useRef<HTMLDetailsElement>(null), trigger = useRef<HTMLElement>(null);
  function close(restoreFocus = false) {
    if (details.current) details.current.open = false;
    if (restoreFocus) trigger.current?.focus();
  }
  return <details ref={details} className={styles.menu} data-reading-extra data-contextual-tools
    onToggle={event => { if (event.currentTarget.open) onOpen?.(); }}
    onBlur={event => { if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) close(); }}
    onKeyDown={event => {
      if (event.key !== "Escape" || !event.currentTarget.open) return;
      event.stopPropagation();
      close(true);
    }}>
    <summary ref={trigger}>{label}</summary>
    <div className={styles.actions} onClick={event => {
      if (event.target instanceof Element && event.target.closest("a")) close();
    }}>{children}</div>
  </details>;
}

const assign = (lessonId: string, kind: "HOMEWORK" | "TEST") =>
  "/teacher/works/new?" + new URLSearchParams({ topic: lessonId, kind });
const history = (kind: "lesson" | "question", id: string) =>
  `/admin/content-history/${kind}/${encodeURIComponent(id)}`;

function DashboardLinks({ admin }: { admin: boolean }) {
  const { t } = useLocale();
  return <>
    <Link prefetch={false} href="/teacher">{t("Кабинет учителя", "Teacher Dashboard")}</Link>
    {admin && <Link prefetch={false} href="/admin">{t("Администрирование", "Administration")}</Link>}
  </>;
}

export function CourseTools({ courseId, chapterId }: { courseId: string; chapterId?: string }) {
  const { t } = useLocale(), { teacher, admin } = useStaffTools();
  if (!teacher) return null;
  const filter = new URLSearchParams({ course: courseId, ...(chapterId && { chapter: chapterId }) });
  return <ToolsMenu label={t("Инструменты курса", "Course tools")}>
    <Link prefetch={false} href={"/library?" + filter}>{t("Выбрать задачи", "Select questions")}</Link>
    <DashboardLinks admin={admin} />
  </ToolsMenu>;
}

export function LessonTools({ lessonId, hasQuestions, revisionHref, packageKey, editable, classroom }: {
  lessonId: string; hasQuestions: boolean; revisionHref?: string; packageKey?: string; editable?: boolean; classroom?: boolean;
}) {
  const { t } = useLocale(), { teacher, admin } = useStaffTools();
  const [opened, setOpened] = useState(false);
  const id = encodeURIComponent(lessonId);
  const { data, isLoading, error } = useResource<PresentationsDto>(teacher && opened ? `teaching/topics/${id}/presentations` : null);
  if (!teacher) return null;
  const presentations = `/teacher/presentations/${id}`;
  return <ToolsMenu label={t("Инструменты урока", "Lesson tools")} onOpen={() => setOpened(true)}>
    {classroom && <Link prefetch={false} href={`/teacher/board/${id}/classroom`}>{t("Режим класса", "Classroom Mode")}</Link>}
    {!isLoading && !error && !!data?.items.length && <Link prefetch={false} href={`/teacher/board/${id}`}>{t("Провести урок", "Teach lesson")}</Link>}
    {!isLoading && !error && data && <Link prefetch={false} href={presentations + "?new=1"}>{t("Создать презентацию", "Create presentation")}</Link>}
    {!isLoading && !error && !!data?.items.length && <Link prefetch={false} href={presentations}>{t("Управлять презентациями", "Manage presentations")}</Link>}
    {revisionHref && <Link prefetch={false} href={revisionHref}>{t("Лист повторения (A4)", "Print revision sheet (A4)")}</Link>}
    {hasQuestions && <>
      <Link prefetch={false} href={"/library?topic=" + id}>{t("Выбрать задачи", "Select questions")}</Link>
      <Link prefetch={false} href={assign(lessonId, "HOMEWORK")}>{t("Назначить домашнюю работу", "Assign homework")}</Link>
      <Link prefetch={false} href={assign(lessonId, "TEST")}>{t("Создать контрольную", "Create assessment")}</Link>
    </>}
    {admin && <>
      {editable && <Link prefetch={false} href={"/admin/courses?lesson=" + id}>{t("Изменить урок", "Edit lesson")}</Link>}
      {packageKey && <Link prefetch={false} href={`/admin/content-packages/${encodeURIComponent(packageKey)}#validate-content`}>{t("Проверить содержимое", "Validate content")}</Link>}
      <Link prefetch={false} href={history("lesson", lessonId)}>{t("История версий", "View version history")}</Link>
    </>}
    <DashboardLinks admin={admin} />
  </ToolsMenu>;
}

export function QuestionTools({ taskId, selectable = false, editable = false, versionId, back }: {
  taskId: string; selectable?: boolean; editable?: boolean; versionId?: string; back?: string;
}) {
  const { t } = useLocale(), { teacher, admin } = useStaffTools(), basket = useTaskBasket();
  if (!teacher || (!admin && !(selectable && basket.data) && !editable && !versionId)) return null;
  const selected = basket.selection.includes(taskId);
  return <ToolsMenu label={t("Инструменты задачи", "Question tools")}>
    {versionId && <Link prefetch={false} href={classroomQuestionHref(taskId, versionId, back)}>{t("Показать задачу на доске", "Present question")}</Link>}
    {selectable && basket.data && <ActionButton secondary
      label={selected ? t("Убрать из набора", "Remove from question set") : t("Добавить в набор", "Select question")}
      action={() => basket.change(ids => ids.includes(taskId) ? ids.filter(id => id !== taskId) : [...ids, taskId])} />}
    {editable && <Link prefetch={false} href={`/teacher/tasks/${encodeURIComponent(taskId)}`}>{t("Изменить задачу", "Edit question")}</Link>}
    {admin && <Link prefetch={false} href={history("question", taskId)}>{t("История версий", "View version history")}</Link>}
  </ToolsMenu>;
}
