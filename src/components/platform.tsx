"use client";
import { ButtonLink, Input } from "./controls";
/* eslint-disable @next/next/no-location-assign-relative-destination -- Authentication changes discard account-specific client state with a full navigation. */
import Link from "next/link";
import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import { useContext, useEffect, useState, useSyncExternalStore } from "react";
import type { Actor } from "@/lib/security";
import { api, LocaleContext, ActorContext, PublicLocaleContext, useLocale, useResource, Form, Field, str, Heading, ErrorNotice, Loading } from "./ui";
import { Dashboard, Classes, ClassDetail, Olympiads, WorkPage, ResultsPage, MyAccess } from "./screens";
import { TaskBasketProvider } from "./task-basket";
import { CatalogScreen, CourseCatalogScreen, TopicScreen } from "./catalog-screen";
import { GuestCourseVisit } from "./guest-course-visit";
import { VisitorStatistics } from "./visitor-statistics";
import { DiscoveryHome, type DiscoveryProps } from "./discovery-home";
import { SquareLessonView } from "./square-lesson";
import type { SquareLesson, SquareQuestionSummary } from "@/lib/square-model";
import { MyLearning } from "./learning-home";
import { CourseReader, CourseReaderOverview, StandaloneLessonReader } from "./course-reader";
import type { CourseReaderData } from "@/lib/course-reader-model";
import { SiteHeader } from "./site-header";
import { SiteFooter } from "./site-footer";
import { AboutArena } from "./about-arena";
import { storedLocale, rememberLocale } from "@/lib/locale";
import { afterSigningIn, authHref, courseContext, localDestination } from "@/lib/auth-navigation";
import { readGuestCourseChoice } from "@/lib/guest-course-choice";
import { isPublicLearningPath, publicPath } from "@/lib/public-presentation";
import type { LanguagePair, PublicPageData } from "@/lib/public-page-model";
import { ViewContext, setViewNonce } from "./view-state";
import type { ViewLens } from "@/lib/request-view";
import type { PracticeProps } from "./standalone-practice";
const StandalonePractice = dynamic(() => import("./standalone-practice").then(m => m.StandalonePractice));
const AdminScreen = dynamic(() => import("./admin-screen").then(m => m.AdminScreen));
const RegistrationForm = dynamic(() => import("./registration-form").then(m => m.RegistrationForm));
const AdminWorkspace = dynamic(() => import("./admin-dashboard").then(m => m.AdminWorkspace));
const StructureEditor = dynamic(() => import("./structure-editor").then(m => m.StructureEditor));
const ContentPackages = dynamic(() => import("./content-packages").then(m => m.ContentPackages));
const ContentPackagePreview = dynamic(() => import("./content-packages").then(m => m.ContentPackagePreview));
const SmartBoard = dynamic(() => import("./smart-board").then(m => m.SmartBoard));
const ClassroomBoard = dynamic(() => import("./classroom-board").then(m => m.ClassroomBoard));
const LessonPresentationWorkspace = dynamic(() => import("./lesson-presentations").then(m => m.LessonPresentationWorkspace));
const ContentVersionHistory = dynamic(() => import("./content-version-history").then(m => m.ContentVersionHistory));
const WorkEditor = dynamic(() => import("./editors").then(m => m.WorkEditor));
const TaskEditor = dynamic(() => import("./editors").then(m => m.TaskEditor));
const OlympiadEditor = dynamic(() => import("./editors").then(m => m.OlympiadEditor));
const StudentProgress = dynamic(() => import("./student-progress").then(m => m.StudentProgress));
const MyProgress = dynamic(() => import("./student-progress").then(m => m.MyProgress));
const ClassProgress = dynamic(() => import("./class-progress").then(m => m.ClassProgress));
const AttemptScreen = dynamic(() => import("./attempt-screen").then(m => m.AttemptScreen));
const MaterialPreview = dynamic(() => import("./view-preview").then(m => m.MaterialPreview));
const TeacherDashboard = dynamic(() => import("./teacher-dashboard").then(m => m.TeacherDashboard));
const StudentPracticeQueue = dynamic(() => import("./student-dashboard").then(m => m.StudentPracticeQueue));
const PersonalTasks=dynamic(()=>import('./personal-tasks').then(m=>m.PersonalTasks));
const PersonalTaskEditor=dynamic(()=>import('./personal-task-editor').then(m=>m.PersonalTaskEditor));
const TeacherSubmissions=dynamic(()=>import('./admin-teacher-submissions').then(m=>m.TeacherSubmissions));
function TaskEditorRoute({id}:{id:string}){
  const r=useResource<{kind:'personal'|'legacy'|'moderated';id?:string;href?:string}>('teacher/task-editor/'+id);
  if(r.error)return <ErrorNotice error={r.error}/>;
  if(!r.data)return <Loading/>;
  if(r.data.kind==='personal')return <PersonalTaskEditor id={r.data.id}/>;
  if(r.data.kind==='moderated')return <section className="card"><h1>Reviewed teacher material</h1><p>Open the submitted version in the review queue. Published copies are updated only through a new review.</p><ButtonLink href={r.data.href!}>Teacher submissions</ButtonLink></section>;
  return <TaskEditor id={id}/>;
}


export function Platform({ discovery, square, squareRevision, publicData, languagePair, archive, reader, presentations, practice }: { discovery?: DiscoveryProps; square?: SquareLesson<SquareQuestionSummary>; squareRevision?: boolean; publicData?: PublicPageData; languagePair?: LanguagePair; archive?: React.ReactNode; reader?: CourseReaderData; presentations?: React.ReactNode; practice?: PracticeProps }) {
  const rawPath = usePathname(), path = publicPath(rawPath), parts = path.split("/").filter(Boolean), publicLearning = isPublicLearningPath(path);
  const initialLocale = useContext(LocaleContext);
  const [actor, setActor] = useState<Actor | null>(null), [ready, setReady] = useState(false), [lang, setLang] = useState<"ru" | "en">(initialLocale);
  const [error, setError] = useState<unknown>(null);
  const [accountLanguage, setAccountLanguage] = useState<"ru" | "en">("en");
  const [lens, setLens] = useState<ViewLens | null>(null);
  const [canPresent, setCanPresent] = useState(false);
  const [canArchive, setCanArchive] = useState(false);
  useEffect(() => {
    type Session = { user: Actor | null; lens: ViewLens | null; presentations: boolean; examArchive?: boolean; examArchiveUntil?: number | null };
    let timer: ReturnType<typeof setTimeout> | undefined;
    let current: AbortController | undefined;
    function access(info: Session) {
      clearTimeout(timer);
      const allowed = !!info.examArchive && !info.lens && info.user?.status === "ACTIVE";
      const remaining = info.examArchiveUntil == null ? Infinity : info.examArchiveUntil - Date.now();
      setCanArchive(allowed && remaining > 0);
      if (allowed && remaining > 0 && Number.isFinite(remaining)) {
        timer = setTimeout(() => access(info), Math.min(remaining, 2_147_483_647));
      }
    }
    function refresh() {
      if (!signedInId || current) return;
      const controller = current = new AbortController();
      void api<Session>("auth/me", "GET", undefined, "same-origin", controller.signal).then(info => {
        if (controller.signal.aborted) return;
        if (info.user?.id !== signedInId || !!info.lens !== preview) {
          window.location.reload();
          return;
        }
        access(info);
        setCanPresent(!!info.presentations && !info.lens);
      }).catch(() => {
        if (!controller.signal.aborted) { clearTimeout(timer); setCanArchive(false); setCanPresent(false); }
      }).finally(() => { current = undefined; });
    }
    let signedInId: string | undefined, preview = false;
    const controller = new AbortController();
    api<Session>("auth/me", "GET", undefined, "same-origin", controller.signal).then(info => {
      if (controller.signal.aborted) return;
      const { user, lens, presentations } = info;
      signedInId = user?.id;
      preview = !!lens;
      access(info);
      setError(null);
      setCanPresent(!!presentations && !lens);
      setViewNonce(lens?.nonce ?? ""); setLens(lens);
      setActor(user);
      const preferred = user?.profile?.locale ?? (!publicLearning ? storedLocale() : undefined) ?? initialLocale;
      setAccountLanguage(preferred);
      if (!publicLearning) { setLang(preferred); if (!lens) rememberLocale(preferred); } else setLang(initialLocale);
    }).catch(err => { if (!controller.signal.aborted) setError(err); })
      .finally(() => { if (!controller.signal.aborted) setReady(true); });
    function restore(e: PageTransitionEvent) { if (e.persisted) refresh(); }
    function resume() { if (!document.hidden) refresh(); }
    document.addEventListener("visibilitychange", resume);
    window.addEventListener("focus", refresh);
    window.addEventListener("pageshow", restore);
    return () => {
      controller.abort();
      current?.abort();
      clearTimeout(timer);
      document.removeEventListener("visibilitychange", resume);
      window.removeEventListener("focus", refresh);
      window.removeEventListener("pageshow", restore);
    };
  }, [initialLocale, publicLearning]);
  const admin = actor?.roles.some(r => r.role === "ADMIN"), teacher = admin || actor?.roles.some(r => r.role === "TEACHER");
  const teacherWorkspace = teacher && (parts[0] === 'teacher' || parts[0] === 'works' || parts[0] === 'attempts');
  const adminWorkspace = !!admin && parts[0] === 'admin';
  const workspaceLanguage = presentations || ["login","register","recover"].includes(parts[0]) || adminWorkspace || teacherWorkspace || actor && !teacher && (!publicLearning || !parts.length) ? "en" : lang;
  const t = (ru: string, en: string) => workspaceLanguage === "ru" ? ru : en;
  // Restoring account preferences also writes html.lang; reapply the workspace
  // language after the actor arrives even when that language remains English.
  useEffect(() => { document.documentElement.lang = workspaceLanguage; }, [workspaceLanguage, actor]);
  const publicPage = publicLearning || ["login", "register", "recover"].includes(parts[0]);
  const boardRoute = parts[0] === "teacher" && parts[1] === "board" && !!parts[2];
  const classroom = boardRoute && parts[3] === "classroom";
  const boardPage = classroom || ready && teacher && boardRoute;
  const markingPage = teacher && (parts[0] === 'attempts' && parts[2] === 'review' || parts[0] === 'teacher' && parts[1] === 'classes' && parts[5] === 'attempts' && !!parts[6]);
  let content;
  if (archive) content = ready && (!canArchive || error || lens) ? <p>Access unavailable.</p> : archive;
  else if (practice) content = <StandalonePractice {...practice} sessionReady={ready && !error} sessionError={error} />;
  else if (presentations) content = !ready ? <Loading /> : canPresent && actor && !lens && !error ? presentations : <p>Access unavailable.</p>;
  else if (!ready && !discovery && !square && !publicData && !reader) content = <Loading />;
  else if (error && !discovery && !square && !publicData && !reader) content = <ErrorNotice error={error} />;
  else if (!publicPage && !actor) content = <Auth mode="login" next={rawPath} />;
  else if (parts[0] === "admin" && !admin || parts[0] === "teacher" && !teacher) content = <div className="notice error">{t("Этот раздел недоступен вашему аккаунту.", "This section is not available to your account.")}</div>;
  else if (square) content = <SquareLessonView contextualTools revisionAvailable={squareRevision} inCourseReader={!!reader} lesson={square} sessionReady={ready && !error} studySession={!ready ? "loading" : error ? "device" : "ready"} />;
  else if (discovery) content = <DiscoveryHome key={discovery.view === "search" ? JSON.stringify([discovery.query, discovery.searchAll]) : discovery.view} {...discovery} sessionReady={ready && !error} />;
  else if (!parts.length) content = <CourseCatalogScreen home />;
  else if (["login", "register", "recover"].includes(parts[0])) content = <Auth mode={parts[0]} />;
  else if (path === "/about") content = <AboutArena />;
  else if (parts[0] === "library") content = <CatalogScreen initial={publicData} />;
  else if (parts[0] === "bookmarks") content = <CatalogScreen bookmarksOnly />;
  else if (reader && !publicData) content = <CourseReaderOverview reader={reader} />;
  else if (parts[0] === "courses") content = parts[2] === "topics" && parts[3] ? <TopicScreen id={parts[3]} initial={publicData} inCourseReader={!!reader} /> : <CourseCatalogScreen key={path} slug={parts[1]} initial={publicData} reader={reader} />;
  else if (parts[0] === "attempts" && parts[1]) content = <AttemptScreen id={parts[1]} review={parts[2] === "review"} />;
  else if (parts[0] === "works" && parts[1]) content = parts[2] === "results" ? <ResultsPage id={parts[1]} /> : <WorkPage id={parts[1]} />;
  else if (parts[0] === "preview" && parts[1] === "works" && parts[2]) content = <MaterialPreview kind="works" id={parts[2]} />;
  else if (parts[0] === "join-class") content = <Classes invite={parts[1]} />;
  else if (parts[0] === "olympiads") content = <Olympiads />;
  else if (parts[0] === "access") content = <MyAccess />;
  else if (boardRoute) content = classroom
    ? <ClassroomBoard lessonId={parts[2] === "selection" ? undefined : parts[2]} />
    : <SmartBoard lessonId={parts[2]} presentationId={parts[3]} />;
  else if (parts[0] === "teacher" && parts[1] === "presentations" && parts[2]) content = <LessonPresentationWorkspace lessonId={parts[2]} />;
  else if (parts[0] === "student" && parts.length === 1) content = <MyLearning sessionReady={ready} />;
  else if (parts[0] === "student" && parts[1] === "review") content = <StudentPracticeQueue />;
  else if (parts[0] === "student" && parts[1] === "notebook") content = <StudentPracticeQueue mistakes />;
  else if (parts[0] === "student" && parts[1] === "progress") content = <MyProgress />;
  else if (parts[0] === "teacher" && parts[1] === "classes" && parts[2] && parts[3] === "progress") content = <ClassProgress classId={parts[2]} />;
  else if (parts[0] === "teacher" && parts[1] === "classes" && parts[2] && parts[3] === "students" && parts[4]) content = parts[5] === "attempts" && parts[6]
    ? <AttemptScreen key={parts[6]} id={parts[6]} review backHref={`/teacher/classes/${parts[2]}/students/${parts[4]}`} />
    : <StudentProgress key={`${parts[2]}/${parts[4]}`} classId={parts[2]} studentId={parts[4]} />;
  else if (parts[0] === "teacher" && parts[1] === "classes") content = parts[2] ? <ClassDetail id={parts[2]} /> : <Classes manage />;
  else if (parts[0] === "teacher" && parts[1] === "works" && parts[2] === "new") content = <WorkEditor />;
  else if (parts[0] === "teacher" && parts[1] === "marking") content = <TeacherDashboard section="marking"/>;
  else if (parts[0] === "teacher" && parts[1] === "assignments") content = <TeacherDashboard section="assignments"/>;
  else if (parts[0] === "teacher" && parts[1] === "tasks") content = !parts[2] ? <PersonalTasks/> : parts[2]==="new" ? <PersonalTaskEditor/> : <TaskEditorRoute id={parts[2]}/>;
  else if (parts[0] === "teacher" && parts[1] === "olympiads") content = <OlympiadEditor />;
  else if(parts[0]==="admin"&&parts[1]==="content-packages")content=parts[3]==="preview"&&parts[4]?<ContentPackagePreview packageKey={parts[2]} lessonId={parts[4]}/>:<AdminWorkspace section="content-packages"><ContentPackages selected={parts[2]}/></AdminWorkspace>;
  else if(parts[0]==="admin"&&parts[1]==="teacher-submissions")content=<AdminWorkspace section="teacher-submissions"><TeacherSubmissions/></AdminWorkspace>;
  else if (parts[0] === "admin" && parts[1] === "courses") content = <AdminWorkspace section="courses"><StructureEditor /></AdminWorkspace>;
  else if (parts[0] === "admin" && parts[1] === "content-history" && (parts[2] === "lesson" || parts[2] === "question") && parts[3]) content = <AdminWorkspace section="courses"><ContentVersionHistory kind={parts[2]} id={parts[3]} /></AdminWorkspace>;
  else if (parts[0] === "admin") content = <AdminScreen section={parts[1] ?? "overview"} />;
  else if (parts[0] === "teacher" && parts.length === 1) content = <TeacherDashboard />;
  else if (["student", "teacher"].includes(parts[0])) content = <Dashboard manage={parts[0] === "teacher"} />;
  else content = <div className="card"><h1>404</h1><Link href="/">{t("На главную", "Go home")}</Link></div>;
  return <LocaleContext.Provider value={workspaceLanguage}><ActorContext.Provider value={actor}><ViewContext.Provider value={lens}><PublicLocaleContext.Provider value={publicLearning ? initialLocale : null}><TaskBasketProvider key={(actor?.id ?? "guest") + (lens?.nonce ?? "")} enabled={!boardPage}>
    <SiteHeader key={"header:" + rawPath} actor={actor} path={path} examArchive={ready && canArchive && !error} presentations={canPresent && !error} hidden={(!!boardPage || !!markingPage || adminWorkspace) && !lens} publicPage={publicLearning || !!archive} languagePair={languagePair} accountLanguage={accountLanguage} viewChanged={setLens} changeLanguage={value => { if (lens) return; setAccountLanguage(value); if (!publicLearning) setLang(value); rememberLocale(value); if (publicLearning) document.documentElement.lang = initialLocale; if (actor) void api("profile", "PATCH", { locale: value }).catch(() => {}); }} />
    <main className={"container" + (adminWorkspace ? " admin-container" : teacherWorkspace ? " teacher-workspace" : "")} id="main-content" data-home={!parts.length} key={"page:" + path}>
      {(discovery || square) && !!error && <ErrorNotice error={error} />}
      {reader ? <CourseReader key={reader.chapterId} reader={reader} lessonToolbar={square ? !square.draft : parts[0] === "courses" && parts[2] === "topics" && !!parts[3]}>{content}</CourseReader>
        : (square ? !square.draft : parts[0] === "courses" && parts[2] === "topics" && !!parts[3])
          ? <StandaloneLessonReader>{content}</StandaloneLessonReader> : content}
    </main>
    {!boardPage && <SiteFooter languagePair={languagePair} />}
    <GuestCourseVisit enabled={ready && !actor && !lens && !error} level={discovery?.direction}
      slug={square?.topic.path.split("/")[2] ?? publicData?.topic?.course.slug ?? reader?.slug ?? publicData?.courses?.find(c => c.slug === parts[1] && !c.locked)?.slug}
      lessonHref={square || publicData?.topic ? rawPath : undefined} lessonTitle={square?.title ?? publicData?.topic?.title} />
    <VisitorStatistics path={path} eligible={ready && !actor && !error && !archive && !presentations} language={lang} />
  </TaskBasketProvider></PublicLocaleContext.Provider></ViewContext.Provider></ActorContext.Provider></LocaleContext.Provider>;
}
function subscribeAuthLocation(changed: () => void) {
  window.addEventListener("popstate", changed);
  window.addEventListener("hashchange", changed);
  return () => {
    window.removeEventListener("popstate", changed);
    window.removeEventListener("hashchange", changed);
  };
}
function Auth({ mode, next }: { mode: string; next?: string }) {
  const { t } = useLocale();
  const [remembered] = useState(readGuestCourseChoice);
  const location=useSyncExternalStore(subscribeAuthLocation,()=>window.location.search + window.location.hash,()=>"");
  const search=location.split("#", 1)[0];
  const query = new URLSearchParams(search);
  const register = mode === "register", recovery = mode === "recover";
  const intended = localDestination(next ? next + location : query.get("next"));
  function finishSignIn() {
    const destination = afterSigningIn(intended, register);
    // A fragment on the current protected page can make this a same-document navigation.
    if (destination === window.location.pathname + window.location.search + window.location.hash) window.location.reload();
    else window.location.assign(destination);
  }
  return <section className={register ? "form-narrow signup-panel" : "form-narrow"}><Heading title={recovery ? t("Восстановить доступ", "Recover your account") : register ? t("Добро пожаловать", "Welcome to Maths4U") : t("С возвращением", "Welcome back")}
    subtitle={t("Один аккаунт для всего обучения.", "One account for all your learning.")} /><div className="card">
    {recovery && <p className="notice">{t("Сообщите школьному администратору свой логин. После проверки личности он выдаст одноразовый код на 60 минут. Личная почта не нужна.", "Tell your school administrator your login. After verifying your identity, they will issue a one-time code valid for 60 minutes. No personal email is required.")}</p>}
    {register ? <RegistrationForm key={search} initialAccountType={query.get("accountType") === "teacher" ? "TEACHER" : "STUDENT"}
      origin={courseContext(intended) ?? remembered} onSignedIn={finishSignIn} />
    : <Form primary label={recovery ? t("Сменить пароль", "Reset password") : t("Войти", "Sign in")} submit={async f => {
      if (recovery) {
        await api("auth/recover", "POST", { token: str(f, "token"), password: str(f, "password") });
        window.location.assign("/login");
        return;
      }
      await api("auth/login", "POST", { username: str(f, "username"), password: str(f, "password") });
      finishSignIn();
    }}>
      {recovery ? <Field name="token" label={t("Код от администратора", "Administrator recovery code")} /> : <label>
        {t("Логин", "Login")}
        <Input name="username" autoComplete="username" autoCapitalize="none" spellCheck={false} required />
      </label>}
      <label>{recovery ? t("Новый пароль", "New password") : t("Пароль", "Password")}
        <Input aria-label={recovery ? t("Новый пароль", "New password") : t("Пароль", "Password")} name="password" type="password" required minLength={recovery ? 10 : 1}
          maxLength={72} autoComplete={recovery ? "new-password" : "current-password"} />
        {recovery && <span className="muted">{t("Не менее 10 символов.", "At least 10 characters.")}</span>}
      </label>
    </Form>}
    <div className="row spread space-top-22" ><ButtonLink className="button quiet" href={authHref(register ? "login" : "register", intended)}>{register ? t("Уже есть аккаунт", "Already have an account") : t("Зарегистрироваться", "Create an account")}</ButtonLink>{!recovery && <Link href="/recover" className="muted">{t("Забыли пароль?", "Forgot password?")}</Link>}</div>
  </div></section>;
}
