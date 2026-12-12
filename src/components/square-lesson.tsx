"use client";
import { assessmentChapter } from "@/lib/night-assessment-index";
import { canUseTeacherLibrary } from "@/lib/teacher-account-model";
import { useView } from "./view-state";
/* eslint-disable react-hooks/set-state-in-effect -- Restore versioned drafts after authentication/hydration. */
import { purePractice } from "@/lib/further-practice";
import { practiceAddress } from "@/lib/lesson-address";
import Link from "next/link";
import { Fragment, useContext, useEffect, useRef, useState } from "react";
import { Button, ButtonLink } from "./controls";
import { ActorContext, api, MathContent, useLocale } from "./ui";
import { LessonPresentations } from "./lesson-presentations";
import { LessonTools, useStaffTools } from "./contextual-tools";
import { StaffStudyAssessments, ExtraStudyPractice, LessonStudy, StudyExampleList, StudyWrittenQuestions } from "./lesson-study";
import { StudyCheckpointReview, useStudyCheckpoints, type StudySessionState } from "./study-checkpoint-progress";
import { useSquareProgress, SquareSaveNotice } from "./square-progress";
import { firstStoredValue } from "@/lib/square-device-progress";
import { questionTitle } from "@/lib/square-presentation";
import { igcsePaperOptions, paperPracticePath, igcsePaperFilter, quadraticTopics, nextSquareReview, type SquareLesson, type SquareQuestion, type SquareQuestionSummary } from "@/lib/square-model";

import { SelectedQuestion, TeacherLessonQuestion } from "./square-question";
import { SquareExamViewer, SquareSetViewer, useQuestionAccountStatus } from "./square-set-viewer";
import { isExamQuestion, usesExamQuestionViewer } from "@/lib/question-viewer-model";
import { isStageSeven, stageSevenLessonNumbers, symmetryLessonId } from "@/lib/stage-seven-navigation";
import { FractionSectionLinks, StageSevenShare, SymmetrySectionLinks } from "./stage-seven-share";
import { ReaderDisplayContext } from "./reader-display";
import { LessonMenu, LessonToolbar } from "./lesson-toolbar";

function CopyPracticeLink({ uid }: { uid: string }) {
  const [copied, setCopied] = useState("");
  const [fallback, setFallback] = useState("");
  const url = () => {
    const paper = new URLSearchParams(location.search).get("paper");
    return location.origin + practiceAddress(location.pathname + (paper ? "?paper=" + encodeURIComponent(paper) : ""), uid);
  };
  return <div>
    <Button variant="text" onClick={async () => {
      const address = url();
      try {
        await navigator.clipboard.writeText(address);
        setCopied(uid);
      } catch { setFallback(address); }
    }}>{copied === uid ? "Link copied" : "Copy link"}</Button>
    {fallback && fallback === url() && <input aria-label="Question link" readOnly value={fallback} onFocus={e => e.target.select()} />}
  </div>;
}

const sectionIds = ["notes", "examples", "practice", "challenge", "review"];
const collectionOrder = ["diagnostic", "short", "variant", "exam", "mixed"];

export function SquareLessonView({ lesson, sessionReady, studySession = "ready", inCourseReader = false, contextualTools = false, revisionAvailable = false }: {
  inCourseReader?: boolean; lesson: SquareLesson<SquareQuestionSummary>; sessionReady: boolean; studySession?: StudySessionState;
  contextualTools?: boolean; revisionAvailable?: boolean;
}) {
  const { t, lang } = useLocale(), root = useRef<HTMLDivElement>(null), sectionNav = useRef<HTMLElement>(null);
  const lens = useView();
  const study = lesson.study;
  const [activeNote, setActiveNote] = useState(study?.sections[0]?.id ?? "");
  const topic = lesson.topic, actor = useContext(ActorContext), state = useSquareProgress(sessionReady, topic);
  const stageSeven = !lesson.draft && isStageSeven(topic.path);
  const display = useContext(ReaderDisplayContext);
  const lessonMenu = useRef<HTMLDialogElement>(null);
  const toolbar = display?.toolbar ? display : undefined;
  const hasToolbar = !!toolbar;
  const lessonNumber = stageSeven ? stageSevenLessonNumbers.get(topic.lessonId) : undefined;
  const [resume, setResume] = useState<string>();
  const paperPracticeLabel = igcsePaperFilter(topic);
  const [questionCache] = useState(() => new Map<string, SquareQuestion>());
  const [questionListOpened, setQuestionListOpened] = useState(false);
  const checkpoints = useStudyCheckpoints(topic.lessonId, !!study && !lesson.draft, studySession);
  const { teacher } = useStaffTools();
  const assessment=teacher && !lens && !lesson.draft && canUseTeacherLibrary(actor) && assessmentChapter(topic.lessonId,topic.version);
  const diagnostic = lesson.questions.find(q => q.collection === "diagnostic")??lesson.questions.find(q=>q.collection==="short")??lesson.questions[0], primary = lesson.questions.filter(q => q.collection === "short");
  const navigation:NonNullable<SquareLesson["navigation"]>=lesson.navigation??{directionPath:"/learn/a-level",directionTitle:"AS & A Level",coursePath:"/courses/maths4u-9709-p1",courseTitle:"Pure 1 · 9709",courseCode:"9709",chapterTitle:"Quadratics",topics:quadraticTopics};
  const topicIndex = navigation.topics.findIndex(q => q.key === topic.key);
  const nextTopic = topicIndex >= 0 ? navigation.topics[topicIndex + 1] : undefined;
  const [uid, setUid] = useState(lesson.initialUid ?? diagnostic.uid), [restored, setRestored] = useState(false), [active, setActive] = useState("notes");
  const queue = nextSquareReview(lesson.questions, state.snapshot), current = lesson.questions.find(q => q.uid === uid) ?? diagnostic;
  const examRoute = study?.examPractice;
  const examViewer = !lesson.draft && !!lesson.initialExamUid;
  const pilot = !lesson.draft && inCourseReader && usesExamQuestionViewer(topic);
  const account = useQuestionAccountStatus(topic, (pilot || examViewer) && sessionReady && !lens);
  const exams = lesson.questions.filter(q => (q.collection === "exam" || q.collection === "mixed") && !q.variantIndex);
  const readyExams = exams.filter(q => !examRoute?.needs[q.family]);
  const rotationMissions = lesson.questions.filter(q=>q.collection==="short" && q.uid.startsWith("s7-rotation-"));
  const solvedMissions = new Set(state.snapshot.evidence.filter(event=>event.correct).map(event=>event.uid));
  const soloMissions = new Set(state.snapshot.evidence.filter(event=>event.correct && !event.helpUsed).map(event=>event.uid));
  const mixedExams = exams.filter(q => examRoute?.needs[q.family]);
  const storageKey = topic.storage + ".resume." + (actor?.id ?? "guest") + "." + topic.version;
  const plan = purePractice(topic.lessonId, topic.version);
  const collection = (q: SquareQuestionSummary) =>
    plan && q.collection === "short" && !plan.core.includes(q.uid) ? "variant" : q.collection;
  const groups = collectionOrder.map(key => ({ key, questions: lesson.questions.filter(q => collection(q) === key && (q.variantIndex===undefined||q.variantIndex===0||q.uid===uid)) })).filter(g => g.questions.length);
  const ordered = groups.flatMap(g => g.questions), group = groups.find(g => g.key === collection(current))!, index = ordered.findIndex(q => q.uid === current.uid);
  const collectionLabel = (key: string) => plan && key === "variant" ? "More practice" : ({ diagnostic: t("Входная проверка", "Quick check"), short: t("Основная практика", "Core practice"), variant: t("Новые варианты", "Fresh variants"), exam: t("Экзаменационные задачи", "Exam-style"), mixed: t("Смешанная практика", "Mixed practice") })[key] ?? key;

  useEffect(() => {
    if (!sessionReady || restored) return;
    const params = new URLSearchParams(location.search), requested = params.get("item");
    // A direct Year 7 question can be remembered as soon as we know the account.
    // Only the review queue needs the learner's progress to finish loading.
    if (!state.ready && !(stageSeven && requested && !params.has("review"))) return;
    const freshPractice = hasToolbar || params.get("start") === "practice";
    let next = requested && lesson.questions.some(q => q.uid === requested) ? requested : params.get("review") && queue.length ? queue[0].uid : "";
    if (!lens && (!next || stageSeven || freshPractice)) {
      try {
        const stored = firstStoredValue(localStorage, [storageKey, ...(topic.compatibleVersions ?? []).map(v => topic.storage + ".resume." + (actor?.id ?? "guest") + "." + v)]);
        if (lesson.questions.some(q => q.uid === stored && (!stageSeven || !isExamQuestion(q)))) {
          if (stageSeven || freshPractice) setResume(stored!);
          else next = stored!;
        }
      } catch { /* draft writer shows failure */ }
    }
    if (!next && !stageSeven && !freshPractice && state.snapshot.evidence.length) next = (queue[0] ?? primary.find(q => !state.snapshot.states[q.family]?.correct) ?? lesson.questions.find(q => q.collection === "mixed"))?.uid ?? "";
    if (next) { setUid(next); try { if (!lens) localStorage.setItem(storageKey, next); } catch { /* draft writer shows failure */ } } setRestored(true);
  }, [sessionReady, state.ready, restored, lesson.questions, queue, storageKey, primary, state.snapshot, lens, actor?.id, topic.compatibleVersions, topic.storage, stageSeven, hasToolbar]);
  useEffect(() => {
    const onHistory = () => {
      if (location.hash !== "#practice") return;
      const item = new URLSearchParams(location.search).get("item");
      setUid(lesson.questions.find(question => question.uid === item)?.uid ?? diagnostic.uid);
    };
    // WebKit can restore the prior URL after a reload before React attaches
    // popstate. Honour explicit links even if the server rendered a later item.
    const reconcile = () => {
      const params = new URLSearchParams(location.search);
      if (params.has("item") || params.get("start") === "practice") onHistory();
    };
    reconcile();
    window.addEventListener("pageshow", reconcile);
    window.addEventListener("popstate", onHistory);
    return () => {
      window.removeEventListener("pageshow", reconcile);
      window.removeEventListener("popstate", onHistory);
    };
  }, [lesson.questions, diagnostic.uid]);
  useEffect(() => { if (actor && sessionReady && !lens && !teacher) void api(topic.api + "/open", "POST").catch(() => {}); }, [actor?.id, sessionReady, topic.api, teacher]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    const header = document.querySelector<HTMLElement>(".topbar"), nav = sectionNav.current, lessonRoot = root.current;
    if (!header || !nav || !lessonRoot) return;
    let frame = 0, lastHeader = -1, lastNav = -1, lastTabs = -1;
    const sections = sectionIds.map(id => document.getElementById(id));
    const notes = study?.sections.map(section => document.getElementById(section.id)) ?? [];
    function update() {
      frame = 0;
      const headerHeight = header!.getBoundingClientRect().height;
      const tabs = nav!.getBoundingClientRect();
      const navHeight = getComputedStyle(nav!).position === "sticky" ? tabs.height : 0;
      nav!.toggleAttribute("data-away", !navHeight && tabs.bottom <= headerHeight);

      const boundary = headerHeight + navHeight + 24;
      let selected = "notes";
      sections.forEach((section, index) => { if (section && section.getBoundingClientRect().top <= boundary) selected = sectionIds[index]; });
      if (innerHeight + scrollY >= document.documentElement.scrollHeight - 2) selected = "review";
      setActive(selected);
      if (study && selected === "notes") {
        let note = study.sections[0].id;
        notes.forEach((section, index) => { if (section && section.getBoundingClientRect().top <= boundary) note = study.sections[index].id; });
        setActiveNote(note);
      }
      const link = nav!.querySelector<HTMLAnchorElement>('[href="#' + selected + '"]');
      const left = nav!.scrollLeft, right = left + nav!.clientWidth;
      const linkLeft = link?.offsetLeft ?? left, linkRight = linkLeft + (link?.offsetWidth ?? 0);
      if (lastHeader !== headerHeight) {
        lessonRoot!.style.setProperty("--lesson-header-height", (lastHeader = headerHeight) + "px");
        if (hasToolbar) lessonRoot!.closest<HTMLElement>("[data-course-reader]")?.style.setProperty("--reader-header-height", headerHeight + "px");
      }
      if (lastNav !== navHeight) lessonRoot!.style.setProperty("--lesson-nav-height", (lastNav = navHeight) + "px");
      if (lastTabs !== tabs.height) lessonRoot!.style.setProperty("--lesson-tabs-height", (lastTabs = tabs.height) + "px");
      if (linkLeft < left) nav!.scrollLeft = linkLeft;
      else if (linkRight > right) nav!.scrollLeft = left + linkRight - right;
    }
    function schedule() { if (!frame) frame = requestAnimationFrame(update); }
    const observer = new ResizeObserver(schedule); observer.observe(header); observer.observe(nav);
    window.addEventListener("scroll", schedule, { passive: true }); window.addEventListener("resize", schedule); update();
    if (stageSeven || hasToolbar && location.hash === "#practice") {
      const anchor = document.getElementById(location.hash.slice(1));
      if (anchor && lessonRoot.contains(anchor)) anchor.scrollIntoView({ behavior: "instant", block: "start" });
    }
    return () => { observer.disconnect(); cancelAnimationFrame(frame); window.removeEventListener("scroll", schedule); window.removeEventListener("resize", schedule); };
  }, [study, stageSeven, hasToolbar]);
  useEffect(() => {
    const lessonRoot = root.current;
    if (!lessonRoot) return;
    const selectors = ".katex-display, .math-content, .stem-leaf-scroll, .table-scroll";
    let frame = 0;
    let active = true, width = -1;
    const pending = new Set<HTMLElement>();
    function collect(element: HTMLElement) {
      if (element.matches(selectors)) pending.add(element);
      element.querySelectorAll<HTMLElement>(selectors).forEach(child => pending.add(child));
    }
    function update() {
      frame = 0;
      const containers = [...pending].filter(element => lessonRoot!.contains(element));
      pending.clear();
      const overflowing = containers.map(element => element.clientWidth > 0 && element.scrollWidth > element.clientWidth + 1);
      containers.forEach((element, index) => {
        const managed = element.hasAttribute("data-math-scroll");
        if (overflowing[index] && (managed || !element.hasAttribute("tabindex"))) {
          element.tabIndex = 0;
          element.setAttribute("data-math-scroll", "");
          element.setAttribute("role", "group");
          const label = element.classList.contains("katex-display")
            ? (lang === "ru" ? "Прокручиваемая формула" : "Scrollable equation")
            : (lang === "ru" ? "Прокручиваемый материал" : "Scrollable maths content");
          element.setAttribute("aria-label", label);
        } else if (!overflowing[index] && managed) {
          for (const attribute of ["tabindex", "role", "aria-label", "data-math-scroll"]) element.removeAttribute(attribute);
        }
      });
    }
    function schedule() {
      if (active && !frame) frame = requestAnimationFrame(update);
    }
    function measureAll() { if (active) { collect(lessonRoot!); schedule(); } }
    const resize = new ResizeObserver(([entry]) => {
      if (entry.contentRect.width === width) return;
      width = entry.contentRect.width;
      measureAll();
    });
    resize.observe(lessonRoot);
    const changes = new MutationObserver(records => {
      for (const record of records) {
        if (record.type === "attributes" && record.target instanceof HTMLElement) collect(record.target);
        const container = record.target instanceof Element ? record.target.closest<HTMLElement>(selectors) : null;
        if (container) pending.add(container);
        record.addedNodes.forEach(node => { if (node instanceof HTMLElement) collect(node); });
      }
      if (pending.size) schedule();
    });
    changes.observe(lessonRoot, { subtree: true, childList: true, attributes: true, attributeFilter: ["open", "hidden", "data-pending"] });
    void document.fonts.ready.then(measureAll);
    measureAll();
    return () => {
      active = false;
      resize.disconnect();
      changes.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [lang]);

  function choose(q: SquareQuestionSummary, scroll = true) {
    setUid(q.uid);
    try { if (!lens) localStorage.setItem(storageKey, q.uid); } catch { /* draft writer shows failure */ }
    if (hasToolbar && !lens && !isExamQuestion(q)) setResume(q.uid);
    const url = new URL(location.href); url.searchParams.delete("start"); url.searchParams.set("item", q.uid); url.hash = "practice";
    if (stageSeven || hasToolbar) history.pushState(null, "", url);
    else history.replaceState(history.state, "", url);
    if (scroll) document.getElementById("practice")?.scrollIntoView({ behavior: "instant", block: "start" });
  }
  const examVariants=current.variantIndex!==undefined?lesson.questions.filter(q=>q.family===current.family):[];
  const lastPreparedS1Variant=topic.packageKey?.startsWith("9709-s1-")&&current.variantIndex===3;
  const checked = group.questions.filter(q => state.snapshot.seen[q.uid]).length;
  const nextExam = examRoute ? readyExams[0] : lesson.questions.find(q => q.collection === "mixed" || q.collection === "exam");
  const extra = study?.extraPractice ?? [];
  const diagnostics = [
    { label:"Course entry check · 10 questions", checks:extra.filter(check=>/^entry-\d+$/.test(check.id)) },
    { label:"Chapter check · 3 decisions", checks:extra.filter(check=>/^decision-\d+$/.test(check.id)) },
  ];
  const remainingPractice = extra.filter(check=>!/^(entry|decision)-\d+$/.test(check.id));
  const written = plan && (plan.written ? lesson.questions.find(q => q.uid === plan.written) : readyExams[0] ?? exams[0]);
  const coreEnd = written && current.uid === plan?.core.at(-1);
  const next = (plan ? group.questions : primary).find(q => !state.snapshot.states[q.family]?.correct) ?? nextExam ?? (examRoute?.starters.length ? undefined : primary[0]);
  const markRead = actor && !teacher && <Button disabled={!!lens || !state.ready || !!state.snapshot.notesRead} onClick={() => void state.markRead()}>{state.snapshot.notesRead ? t("✓ Конспект прочитан", "✓ Notes marked as read") : t("Отметить прочитанным", "Mark notes as read")}</Button>;
  const sectionLinks = [t("Конспект", "Notes"), t("Примеры", "Examples"), t("Практика", "Practice"), lang === "ru" ? "Задачи" : <><span className="square-tab-full">Exam-style</span><span className="square-tab-short">Exam</span></>, t("Повторение", "Review")].map((label, i) =>
    <a key={sectionIds[i]} href={"#" + sectionIds[i]} aria-current={active === sectionIds[i] ? "location" : undefined}>{label}</a>);
  return <div className="square-lesson" ref={root} data-structured-notes={study ? "" : undefined}>
    {lesson.draft&&<p className="muted">{t("Не опубликовано · предпросмотр администратора","Unpublished · administrator preview")}</p>}
    {!inCourseReader && <nav className="square-crumbs" aria-label={t("Путь", "Breadcrumb")}>
      <Link className="square-crumbs-direction" href={navigation.directionPath}>{navigation.directionTitle}</Link>
      <span className="square-crumbs-direction" aria-hidden="true"> / </span>
      <Link className="square-crumbs-course" href={navigation.coursePath} title={navigation.courseTitle}>
        <span className={navigation.courseCode ? "square-crumbs-course-title" : undefined}>{navigation.courseTitle}</span>
        {navigation.courseCode && <span className="square-crumbs-course-code">{navigation.courseCode}</span>}
      </Link>
      <span aria-hidden="true"> › </span>
      {navigation.chapterPath
        ? <Link className="square-crumbs-chapter" href={navigation.chapterPath}>{navigation.chapterTitle}</Link>
        : <span className="square-crumbs-chapter">{navigation.chapterTitle}</span>}
    </nav>}
    <header className="square-heading"><h1>{lessonNumber ? lessonNumber + " " : ""}{topic.title}</h1>
      {lesson.summaryHtml ? <p dangerouslySetInnerHTML={{ __html: lesson.summaryHtml }} /> : <p>{topic.summary}</p>}
      <ButtonLink className="square-quick-check" variant="text" href="#practice">{t("Начать с короткой проверки →", "Try the quick check →")}</ButtonLink>
      {diagnostics.filter(group=>group.checks.length).map(group=><ExtraStudyPractice key={group.label} label={group.label} checks={group.checks} lessonId={topic.lessonId} onCheckpoint={checkpoints.record} session={studySession} />)}
      {contextualTools && <LessonTools key={topic.lessonId} lessonId={topic.lessonId} hasQuestions={!!lesson.questions.length}
        packageKey={topic.packageKey} classroom={!!(topic.packageKey && study)} revisionHref={revisionAvailable ? topic.path + "?view=revision" : undefined} />}
      {stageSeven && !toolbar && <StageSevenShare path={topic.path} />}
      {!contextualTools && teacher && !lesson.draft && <ButtonLink data-reading-extra href={"/teacher/works/new?topic=" + topic.lessonId}>{t("Задание из темы", "Assign from this topic")} →</ButtonLink>}
    </header>
    {!lesson.draft && paperPracticeLabel && <nav className="row" aria-label={paperPracticeLabel} style={{ flexWrap: "wrap" }}>
      <a href={topic.path + "#practice"} aria-current={!lesson.practicePaper ? "page" : undefined}>All practice</a>
      {igcsePaperOptions(topic).map(paper => <a key={paper} href={paperPracticePath(topic,paper) + "?paper=" + paper + "#practice"}
        aria-current={lesson.practicePaper === paper ? "page" : undefined}>Paper {paper}</a>)}
    </nav>}
    {!inCourseReader && navigation.topics.length > 1 && <details className="square-topic-picker" onKeyDown={event => {
      const picker = event.currentTarget;
      if (event.key !== "Escape" || !picker.open) return;
      event.preventDefault();
      picker.open = false;
      picker.querySelector("summary")?.focus();
    }}>
      <summary>{topicIndex >= 0 ? t(`Урок ${topicIndex + 1} из ${navigation.topics.length}`, `Lesson ${topicIndex + 1} of ${navigation.topics.length}`) : t("Темы главы", "Chapter lessons")}<span aria-hidden="true">▾</span></summary>
      <nav aria-label={t("Выбрать тему главы", "Choose a chapter topic")}>
        {navigation.topics.map(q => <Link key={q.key} href={q.path} prefetch={false} aria-current={q.key === topic.key ? "page" : undefined}
          onClick={event => {
            const picker = event.currentTarget.closest("details");
            if (!picker) return;
            picker.open = false;
            if (q.key === topic.key) picker.querySelector("summary")?.focus();
          }}>
          {q.title}
        </Link>)}
      </nav>
    </details>}
    <nav className="square-nav" ref={sectionNav} aria-label={t("Разделы урока", "Lesson sections")}>
      {toolbar
        ? <LessonToolbar display={toolbar} menu={lessonMenu} number={lessonNumber} active={active} note={activeNote} sections={study?.sections}>
          {sectionLinks}
        </LessonToolbar>
        : sectionLinks}
    </nav>
    {toolbar && !study && <LessonMenu menu={lessonMenu} display={toolbar} title={topic.title} links={sectionLinks} />}
    {study
      ? <LessonStudy readerGlossary={inCourseReader} lesson={lesson} study={study} activeId={activeNote} checkpoints={checkpoints.checks} onCheckpoint={checkpoints.record} session={studySession}
        menuRef={lessonMenu} menu={toolbar ? { title: [lessonNumber, topic.title].filter(Boolean).join(" "), links: sectionLinks, display: toolbar } : undefined}
        introduction={stageSeven && topic.lessonId === symmetryLessonId ? <SymmetrySectionLinks sections={study.sections.map(section => section.id)} />
          : stageSeven && study.sections.some(section => section.id === "fraction-week") ? <FractionSectionLinks /> : undefined}>{markRead}</LessonStudy>
      : <section className="card square-reading" id="notes"><MathContent html={lesson.notes} />{markRead}</section>}
    {assessment && <StaffStudyAssessments key={assessment.packageKey} chapter={assessment.packageKey}
      handoutPath="?view=assessment-handout&form=" panelId="staff-assessments" />}
    {teacher && !lesson.draft && topic.lessonId === "igcse-0580-diff-tangent-estimates" && topic.version === "1.1.0" &&
      <StaffStudyAssessments key="differentiation" chapter="differentiation" />}
    {teacher && !lesson.draft && topic.lessonId === "addmaths-0606-quadratics-simultaneous-quadratic-roots" && topic.version === "1.6.0" &&
      <StaffStudyAssessments key="addmaths-quadratics" chapter="addmaths-quadratics"
        handoutPath="?view=assessment-handout&form=" panelId="quadratics-assessments" />}
    {teacher && !lesson.draft && topic.lessonId === "addmaths-0606-factors-polynomials-operations" && topic.version === "1.3.0" &&
      <StaffStudyAssessments key="addmaths-polynomials" chapter="addmaths-polynomials"
        handoutPath="?view=assessment-handout&form=" panelId="polynomials-assessments" />}
    {teacher && !lesson.draft && topic.lessonId === "addmaths-0606-equations-inequalities-graphs-linear-modulus-equations" && topic.version === "1.4.0" &&
      <StaffStudyAssessments key="addmaths-equations" chapter="addmaths-equations"
        handoutPath="?view=assessment-handout&form=" panelId="equations-assessments" />}
    {teacher && !lesson.draft && topic.lessonId === "addmaths-0606-logs-bases-and-powers" && topic.version === "1.3.0" &&
      <StaffStudyAssessments key="addmaths-logarithms" chapter="addmaths-logarithms"
        handoutPath="?view=assessment-handout&form=" panelId="logarithms-assessments" />}
    {teacher && !lesson.draft && topic.lessonId === "addmaths-0606-lines-distance-midpoint-gradient" && topic.version === "1.2.0" &&
      <StaffStudyAssessments key="addmaths-lines" chapter="addmaths-lines"
        handoutPath="?view=assessment-handout&form=" panelId="lines-assessments" />}
    {teacher && !lesson.draft && topic.lessonId === "addmaths-0606-circles-equations-of-circles" && topic.version === "1.1.0" &&
      <StaffStudyAssessments key="addmaths-circles" chapter="addmaths-circles"
        handoutPath="?view=assessment-handout&form=" panelId="circles-assessments" />}
    {teacher && !lesson.draft && topic.lessonId === "addmaths-0606-circular-angles-in-radians" && topic.version === "1.1.0" &&
      <StaffStudyAssessments key="addmaths-circular-measure" chapter="addmaths-circular-measure"
        handoutPath="?view=assessment-handout&form=" panelId="circular-measure-assessments" />}
    {teacher && !lesson.draft && topic.lessonId === "addmaths-0606-trig-exact-values" && topic.version === "1.1.0" &&
      <StaffStudyAssessments key="addmaths-trigonometry" chapter="addmaths-trigonometry"
        handoutPath="?view=assessment-handout&form=" panelId="addmaths-trigonometry-assessments" />}
    {teacher && !lesson.draft && topic.lessonId === "addmaths-0606-count-factorial-notation" && topic.version === "1.1.0" &&
      <StaffStudyAssessments key="addmaths-counting" chapter="addmaths-counting"
        handoutPath="?view=assessment-handout&form=" panelId="addmaths-counting-assessments" />}
    {teacher && !lesson.draft && topic.lessonId === "igcse-0580-functions-notation" && topic.version === "1.1.0" &&
      <StaffStudyAssessments key="functions" chapter="functions" />}
    {teacher && !lesson.draft && topic.lessonId === "igcse-0580-coordinate-coordinates" && topic.version === "1.2.0" &&
      <StaffStudyAssessments key="coordinate-geometry" chapter="coordinate-geometry" />}
    {teacher && !lesson.draft && topic.lessonId === "igcse-0580-geometry-plane-figures" && topic.version === "1.1.0" &&
      <StaffStudyAssessments key="geometry" chapter="geometry" />}
    {teacher && !lesson.draft && topic.lessonId === "igcse-0580-mensuration-metric" && topic.version === "1.3.1" &&
      <StaffStudyAssessments key="mensuration" chapter="mensuration" />}
    {teacher && !lesson.draft && topic.lessonId === "igcse-0580-trigonometry-pythagoras" && topic.version === "1.1.0" &&
      <StaffStudyAssessments key="trigonometry" chapter="trigonometry" />}
    {teacher && !lesson.draft && topic.lessonId === "igcse-0580-tv-translations" && topic.version === "1.1.0" &&
      <StaffStudyAssessments key="transformations-vectors" chapter="transformations-vectors" />}
    {teacher && !lesson.draft && topic.lessonId === "igcse-0580-prob-single-events" && topic.version === "1.1.0" &&
      <StaffStudyAssessments key="probability" chapter="probability" />}
    {teacher && !lesson.draft && topic.lessonId === "igcse-0580-statistics-data-and-tables" && topic.version === "1.1.0" &&
      <StaffStudyAssessments key="statistics" chapter="statistics" />}
    <section className="card square-reading" id="examples"><h2>{t("Разобранные примеры", "Worked examples")}</h2>{study ? <StudyExampleList study={study} examples={lesson.examples} /> : lesson.examples.map(e => <article className="square-example" key={e.title}><h3>{e.title}</h3><MathContent html={e.question} /><details><summary>{t("Посмотреть решение", "Follow the solution")}</summary><MathContent html={e.solution} /></details></article>)}</section>
    <section id="practice" className="card square-practice" data-year-seven={stageSeven || undefined}><h2>{stageSeven
      ? lessonNumber ? lessonNumber + " · " + topic.title : "Practice"
      : topic.title + " · Practice"}</h2>
      {lesson.unavailableItem ? <div role="alert">
        <p>This question is unavailable.</p>
        <a href={practiceAddress(topic.path)}>Start practice in this lesson</a>
      </div> : pilot && !isExamQuestion(current) ? <SquareSetViewer lesson={lesson} sessionReady={sessionReady} reportReady={restored && sessionReady}
        enabled={restored && sessionReady && state.ready && !state.error && lens?.mode !== "USER"}
        section="practice" current={current} questions={ordered.filter(q => !isExamQuestion(q)
          && (!plan || (collection(q) === "short") === (collection(current) === "short")))} cache={questionCache} resume={!lens ? resume : undefined}
        choose={id => { const question = ordered.find(q => q.uid === id); if (question && id !== uid) choose(question, false); }}
        progress={state.snapshot} account={account} prerequisites={() => null}
        onResult={(question, event, result) => state.record(event, question.family, result)} /> : <>
      <div className="practice-card-line">
        <div><span className="square-collection">{collectionLabel(collection(current))}</span><p className="square-question-position" aria-live="polite">{t("Вопрос", "Question")} {group.questions.findIndex(q => q.uid === uid) + 1} {t("из", "of")} {group.questions.length}</p></div>
        {!lesson.draft && !lens && <CopyPracticeLink uid={current.uid} />}
      </div>
    {examVariants.length>1&&<div className="row spread"><p>Same skill, fresh numbers · {current.variantIndex===0?"Main question":"Variant "+current.variantIndex}</p>{lastPreparedS1Variant?<p>This is the last prepared variant. Review your method or choose another question.</p>:<Button onClick={()=>choose(examVariants.find(q=>q.variantIndex===((current.variantIndex??0)+1)%4)!)}>Try a fresh version of this question →</Button>}</div>}
      {examRoute?.needs[current.family] && <ExamPrerequisites lesson={lesson} family={current.family} />}
      {teacher && !lens ? <TeacherLessonQuestion key={uid} topic={topic} q={current} /> : <SelectedQuestion cache={questionCache} reportReady={restored && sessionReady} topic={topic} key={topic.version + ":" + current.uid + ":" + (actor?.id ?? "guest")} q={current} enabled={restored && sessionReady && state.ready && !state.error && lens?.mode !== "USER"} onResult={async (event, result) => { await state.record(event, current.family, result); }} />}
      <div className="square-question-nav" aria-label={t("Навигация по вопросам", "Question navigation")}>
        {!lens && resume && resume !== uid && <Button variant="text" onClick={() => {
          const previous = ordered.find(question => question.uid === resume);
          if (previous) choose(previous);
        }}>{t("Продолжить с сохранённого задания", "Resume saved question")}</Button>}
        <div className="row spread"><div className="row"><Button disabled={index === 0} onClick={() => choose(ordered[index - 1])}>{t("← Назад", "← Previous")}</Button>{coreEnd ? <ButtonLink href={topic.path + "?exam=" + written.uid + "#challenge"}>Written question →</ButtonLink>
        : <Button disabled={index === ordered.length - 1} onClick={() => choose(ordered[index + 1])}>{t("Далее →", "Next →")}</Button>}</div></div>
        {(!teacher || lens) && <><progress max={group.questions.length} value={checked} aria-label={t("Проверено в этой подборке", "Questions checked in this collection")} /><p className="square-progress-label">{checked} / {group.questions.length} {t("проверено в этой подборке", "checked in this collection")}</p></>}
        {topic.packageKey?.startsWith("0606-") && topic.version==="1.1.0" && ["Starting point","Mixed practice"].map(label=>{
          const cards=ordered.filter(q=>q.title.startsWith(label+" · ") && !isExamQuestion(q));
          return cards.length>0 && <details key={label} className="square-question-list">
            <summary>{label} ({cards.length})</summary>
            <div className="row">{cards.map(q=><Button key={q.uid} onClick={()=>choose(q)}>{q.title}</Button>)}</div>
          </details>;
        })}
        <details className="square-question-list" onToggle={event => { if (event.currentTarget.open) setQuestionListOpened(true); }}><summary>{t("Все вопросы", "Question list")}</summary>{questionListOpened && groups.filter(g => !examViewer || !isExamQuestion({ collection: g.key })).map(g => <div key={g.key}><h3>{collectionLabel(g.key)}</h3><ol>{g.questions.map((q, i) => <li key={q.uid}><Button variant="text" aria-current={q.uid === uid ? "step" : undefined} onClick={e => { const disclosure = e.currentTarget.closest("details"); if (disclosure) { disclosure.open = false; disclosure.querySelector("summary")?.focus({ preventScroll: true }); } choose(q); }}><span>{i + 1}. {questionTitle(q)}</span>{!!state.snapshot.seen[q.uid] && <span className="square-list-checked">{t("Проверено", "Checked")}</span>}</Button></li>)}</ol></div>)}</details>
      </div>
      </>}
      {study?.sections.filter(s=>/^(?:s[89]|statistics)-transfer$/.test(s.id)).map(s=><p key={s.id}><a href={"#"+s.id}>Try a different problem →</a></p>)}
      {rotationMissions.length>0 && <details>
        <summary>Rotation workshop</summary>
        <p>{rotationMissions.filter(q=>solvedMissions.has(q.uid)).length} of {rotationMissions.length} solved · {rotationMissions.filter(q=>soloMissions.has(q.uid)).length} without a hint</p>
        <p><a href="#rotation-workshop">Explore a turn</a> · <a href={topic.path+"?exam=s7-rotation-paper-0#challenge"}>Try a turn on paper</a></p>
      </details>}
      <div className="square-next row">{plan ? <>
        {pilot && collection(current) === "variant" && <Button variant="text" onClick={()=>choose(groups.find(g=>g.key==="short")!.questions[0])}>Core practice</Button>}
        {collection(current) === "short" && groups.some(g=>g.key==="variant") && <Button variant="text" onClick={()=>choose(groups.find(g=>g.key==="variant")!.questions[0])}>More practice</Button>}
        {!written && lesson.relatedWritten?.[0] && <ButtonLink prefetch={false} href={lesson.relatedWritten[0].href}>Written question</ButtonLink>}
        {written && (pilot || !coreEnd) && <ButtonLink href={topic.path + "?exam=" + written.uid + "#challenge"}>Written question</ButtonLink>}
      </> : next && !(examViewer && isExamQuestion(next)) ? <Button onClick={() => choose(next)}>{t("Следующий шаг →", "Next step →")}</Button> : <ButtonLink href="#challenge">{t("Экзаменационная практика →", "Try exam-style practice →")}</ButtonLink>}{current.variantIndex===undefined && lesson.questions.some(q => q.family === current.family && q.uid !== current.uid) && <Button onClick={() => choose(lesson.questions.filter(q => q.family === current.family && q.uid !== current.uid).sort((a, b) => (state.snapshot.seen[a.uid] ?? 0) - (state.snapshot.seen[b.uid] ?? 0))[0])}>{t("Новый вариант", "Try a fresh variant")}</Button>}<a href="#examples">{t("Повторить метод", "Review the method")}</a></div>
      {(!teacher || lens) && <SquareSaveNotice state={state} />}
      {!!remainingPractice.length && <ExtraStudyPractice checks={remainingPractice} lessonId={topic.lessonId} onCheckpoint={checkpoints.record} session={studySession} />}
      {!!study?.previousChecks?.length && <ExtraStudyPractice label="Previous checkpoints" checks={study.previousChecks} lessonId={topic.lessonId} onCheckpoint={checkpoints.record} session={studySession} />}
    </section>
    <section id="challenge" className="card">
      <h2>{t("Примените метод · авторские экзаменационные задачи", "Apply it · original exam-style problems")}</h2>
      <p>{t("Запишите решение на бумаге и сравните его с разбором и критериями.", "Show your working on paper and compare it with the worked solution and marking guidance.")}</p>
      {!!lesson.relatedWritten?.length && <nav aria-label="Related written problems" className="row square-chapter-next">
        {lesson.relatedWritten.map((link,i) => <ButtonLink key={link.href} prefetch={false} variant="outline" href={link.href}>
          Written problem {i+1} · {link.title}
        </ButtonLink>)}
      </nav>}
      {!examViewer && examRoute && <h3>Start after this lesson</h3>}
      {!examViewer && !!examRoute?.starters.length && <StudyWrittenQuestions questions={examRoute.starters} />}
      {examViewer ? <SquareExamViewer lesson={lesson} sessionReady={sessionReady} progress={state.snapshot} account={account} cache={questionCache}
        enabled={sessionReady && state.ready && !state.error && lens?.mode !== "USER"}
        prerequisites={family => <ExamPrerequisites lesson={lesson} family={family} />}
        onResult={(question, event, result) => state.record(event, question.family, result)} /> : <>
      {readyExams.length > 0 && <div className="square-challenges">{readyExams.map(q =>
        <Button key={q.uid} onClick={() => choose(q)}><strong>{questionTitle(q)}</strong><span>{q.marks} {t("баллов за письменное решение →", "written marks →")}</span></Button>
      )}</div>}
      {mixedExams.length > 0 && <details className="exam-mixed">
        <summary>Mixed chapter practice</summary>
        <p>Try these after completing this chapter.</p>
        <div className="square-challenges">{mixedExams.map(q => <div key={q.uid}>
          <Button onClick={() => choose(q)}><strong>{questionTitle(q)}</strong><span>{q.marks} written marks →</span></Button>
          <ExamPrerequisites lesson={lesson} family={q.family} />
        </div>)}</div>
      </details>}
      </>}
      {examViewer && !!examRoute?.starters.length && <section aria-label="Additional lesson exercises">
        <h3>Additional lesson exercises</h3>
        <StudyWrittenQuestions questions={examRoute.starters} />
      </section>}
    </section>
    <section id="review" className="card"><h2>{t("Вернитесь к тому, что требует практики", "Come back to what needs practice")}</h2>{study && <><ButtonLink href={topic.path + "?view=revision"}>Quick revision sheet (A4)</ButtonLink><StudyCheckpointReview study={study} checks={checkpoints.checks} /></>}
      {study && studySession === "device" && <p role="status">Account status is temporarily unavailable. New checkpoints are saved on this device.</p>}
      {checkpoints.issue && <p role="alert">Your checkpoint history is unavailable. You can still check answers.</p>}
      {!Object.keys(state.snapshot.states).length && !Object.keys(checkpoints.checks).length ? <p>{t("План повторения появится после первой проверки.", "Your review plan starts after your first check.")}</p> : <><p>{queue.length ? t("Навыков для повторения сейчас: " + queue.length + ".", queue.length + (queue.length === 1 ? " skill is" : " skills are") + " ready for review.") : t("Нет заданий из практики для повторения сейчас.", "No practice variants are due now.")}</p>{queue.length > 0 && <Button onClick={() => choose(queue[0])}>{t("Повторить на новом варианте →", "Review with a fresh variant →")}</Button>}{Object.keys(state.snapshot.states).length > 0 && <p className="muted">{t("После верного ответа без помощи: через 1, 3, 7 и 14 дней. Повторы в тот же день не увеличивают интервал. Ошибки возвращаются сегодня; ответы с помощью — раньше.", "After a correct answer without help: 1, 3, 7, then 14 days. Same-day retries do not advance the interval. Mistakes return today; answers with help return sooner.")}</p>}</>}</section>
    {!inCourseReader && <nav className="row square-chapter-next" aria-label={t("Продолжить изучение главы", "Continue this chapter")}>
      {nextTopic
        ? <ButtonLink href={nextTopic.path}>{t("Следующий урок", "Next lesson")} · {nextTopic.title} →</ButtonLink>
        : <ButtonLink href={navigation.chapterPath ?? navigation.coursePath}>{navigation.chapterPath ? t("Вернуться к главе", "Back to chapter") : t("Вернуться к курсу", "Back to course")}</ButtonLink>}
    </nav>}
    {topic.packageKey==="9709-p1-quadratics"&&<p><Link href={topic.path+"?practice=previous"}>Earlier practice and saved answers</Link></p>}
    {["9709-p1-functions","9709-p1-coordinate-geometry","9709-p1-circular-measure","9709-p1-trigonometry","9709-p1-series","9709-p1-binomial-expansion","9709-p1-differentiation","9709-p1-integration","9709-s1-representation","9709-s1-central-tendency","9709-s1-variation","9709-s1-probability","9709-s1-counting","9709-s1-distributions","9709-s1-binomial-geometric","9709-s1-normal"].includes(topic.packageKey??"")&&<p><Link href={topic.path+"?view=legacy"}>Question bank and saved work</Link></p>}
    {teacher && !contextualTools && <LessonPresentations lessonId={topic.lessonId} />}
    {!topic.packageKey&&<details className="square-source"><summary>{t("Об этих материалах и сохранённой работе", "About these materials and your existing work")}</summary><p>{t("Задачи взяты из авторской коллекции Maths4U Quadratics. В этом уроке нет экзаменационных вопросов или рисунков Cambridge.", "Questions come from the independently authored Maths4U Quadratics collection. No Cambridge examination questions or graphics are included in this lesson.")}</p><p><Link href={topic.path + "?view=legacy"}>{t("Прежние конспекты, банк и попытки", "Earlier notes, bank and saved attempts")}</Link> · <Link href="/student/progress">{t("Прогресс класса и прежние ответы", "Class progress and previous answers")}</Link></p></details>}
  </div>;
}

function ExamPrerequisites({ lesson, family }: { lesson: SquareLesson<SquareQuestionSummary>; family: string }) {
  const links = (lesson.study?.examPractice?.needs[family] ?? []).flatMap(target => {
    const related=lesson.study?.related?.find(item=>item.href===target);if(related)return [related];
    const [key, section] = target.split("#");
    const topic = lesson.navigation?.topics.find(item => item.key === key);
    if (!topic) return [];
    const title = section === "find-tangents-from-an-external-point" ? "Two tangents from a point" : topic.title;
    return [{ href: topic.path + (section ? "#" + section : ""), title }];
  });
  if (!links.length) return null;
  return <p className="exam-prerequisites muted">Review {links.map((link, i) => <Fragment key={link.href}>
    {i > 0 && (i === links.length - 1 ? " and " : ", ")}<Link href={link.href}>{link.title}</Link>
  </Fragment>)} first.</p>;
}
