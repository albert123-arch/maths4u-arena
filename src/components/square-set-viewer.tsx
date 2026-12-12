"use client";

import { useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { authHref } from "@/lib/auth-navigation";
import { isExamQuestion, questionBatchSize, questionIndicator, type QuestionAccountStatus, type QuestionActivity } from "@/lib/question-viewer-model";
import { firstStoredValue } from "@/lib/square-device-progress";
import type { CheckEvent, CheckResult, Evidence, QuadraticTopic, SquareLesson, SquareQuestion, SquareQuestionSummary, SquareSnapshot } from "@/lib/square-model";
import { ActionButton, ActorContext, api, ErrorNotice, Loading, useResource } from "./ui";
import { Button, ButtonLink } from "./controls";
import { ReaderDisplayContext } from "./reader-display";
import { useView } from "./view-state";
import { loadSquareQuestions, QuestionStatement, SelectedQuestion, TeacherLessonQuestion } from "./square-question";
import { QuestionViewer } from "./question-viewer";
import styles from "./question-viewer.module.css";
import { isStageSeven } from "@/lib/stage-seven-navigation";
import { StageSevenShare, SymmetryNext } from "./stage-seven-share";

type AccountRecords = Record<string, QuestionAccountStatus>;

export function useQuestionAccountStatus(topic: QuadraticTopic, enabled: boolean) {
  const actor = useContext(ActorContext);
  const owner = actor?.id;
  const path = topic.api + "/question-bookmark?version=" + encodeURIComponent(topic.version);
  const { data, error, isLoading, refresh } = useResource<AccountRecords>(enabled && owner ? path : null);
  const [changes, setChanges] = useState<{ owner?: string; bookmarks: Record<string, boolean> }>();
  const records = enabled && owner && !isLoading && !error ? data : null;
  return {
    records, error, refresh,
    saved(uid: string) {
      if (!enabled || !owner) return undefined;
      return (changes?.owner === owner ? changes.bookmarks[uid] : undefined) ?? (records ? !!records[uid]?.saved : undefined);
    },
    update(uid: string, saved: boolean) {
      setChanges(previous => ({ owner, bookmarks: { ...(previous?.owner === owner ? previous?.bookmarks : {}), [uid]: saved } }));
    },
  };
}

function TextbookQuestions({ topic, questions, visible, selected, active, cache, onWork }: {
  topic: QuadraticTopic; questions: readonly SquareQuestionSummary[]; visible: readonly SquareQuestionSummary[];
  selected: string; active: ReactNode; cache: Map<string, SquareQuestion>; onWork: (question: SquareQuestionSummary) => void;
}) {
  const previews = JSON.stringify(visible.filter(question => question.uid !== selected && !("prompt" in question)).map(question => question.uid));
  const [unavailable, setUnavailable] = useState<ReadonlySet<string>>(() => new Set());
  const [error, setError] = useState<unknown>(null);
  const [retry, setRetry] = useState(0);
  const { version, api: endpoint } = topic;
  useEffect(() => {
    const ids = (JSON.parse(previews) as string[]).filter(uid => !cache.has(version + ":" + uid));
    if (!ids.length) return;
    let live = true;
    async function load() {
      for (let start = 0; start < ids.length && live; start += questionBatchSize) {
        const batch = ids.slice(start, start + questionBatchSize);
        await loadSquareQuestions({ api: endpoint, version }, cache, batch, true);
        if (live) setUnavailable(old => {
          const next = new Set(old);
          for (const uid of batch) {
            if (cache.has(version + ":" + uid)) next.delete(uid);
            else next.add(uid);
          }
          return next;
        });
      }
    }
    void load().catch(cause => { if (live) setError(cause); });
    return () => { live = false; };
  }, [previews, version, endpoint, cache, retry]);

  const visibleIds = new Set(visible.map(question => question.uid));
  return <>
    <ErrorNotice error={error} />
    {!!error && <Button variant="outline" onClick={() => { setError(null); setRetry(value => value + 1); }}>Retry loading questions</Button>}
    <ol role="list" aria-label="Textbook exercise" className={styles.exercise}>
      {questions.map((question, index) => {
        const current = question.uid === selected;
        if (!current && !visibleIds.has(question.uid)) return null;
        const heading = "Question " + (index + 1);
        const statement = "prompt" in question ? question as SquareQuestion : cache.get(version + ":" + question.uid);
        return <li key={question.uid} value={index + 1} data-current-exercise={current ? "" : undefined}
          tabIndex={current ? -1 : undefined} aria-label={heading}>
          {current ? active : <article className="square-question">
            {statement ? <>
              <QuestionStatement question={statement} heading={heading} />
              <Button variant="outline" onClick={() => onWork(question)}>Work on question {index + 1}</Button>
            </> : <><h3>{heading}</h3>{unavailable.has(question.uid) ? <p>Question unavailable</p> : !error && <Loading />}</>}
          </article>}
        </li>;
      })}
    </ol>
  </>;
}

type SetProps = {
  lesson: SquareLesson<SquareQuestionSummary>;
  sessionReady: boolean;
  enabled: boolean;
  reportReady?: boolean;
  progress: SquareSnapshot;
  account: ReturnType<typeof useQuestionAccountStatus>;
  prerequisites: (family: string) => ReactNode;
  onResult: (question: SquareQuestionSummary, event: CheckEvent, result: CheckResult) => Promise<void>;
};

export function SquareSetViewer({ lesson, sessionReady, enabled, reportReady = sessionReady, progress, account, prerequisites, onResult, questions, current, choose, cache, resume, remember, section }: SetProps & {
  questions: SquareQuestionSummary[]; current: SquareQuestionSummary; choose: (uid: string) => void;
  cache: Map<string, SquareQuestion>; resume?: string; remember?: (uid: string) => void; section: "practice" | "challenge";
}) {
  const actor = useContext(ActorContext), display = useContext(ReaderDisplayContext), lens = useView();
  const { topic } = lesson;
  const stageSeven = isStageSeven(topic.path);
  const teacher = !lens && actor?.roles.some(role => role.role === "TEACHER" || role.role === "ADMIN");
  const owner = actor?.id ?? "guest";
  const [activity, setActivity] = useState<{ owner: string; values: Record<string, QuestionActivity> }>();
  const drafts = useMemo(() => sessionReady && !lens && !teacher ? questionDraftActivity(topic, lesson.questions, owner) : {},
    [sessionReady, lens, teacher, topic, lesson.questions, owner]);
  const latest = useMemo(() => {
    const byUid = new Map<string, Evidence>();
    for (const item of progress.evidence) {
      if (item.at >= (byUid.get(item.uid)?.at ?? 0)) byUid.set(item.uid, item);
    }
    return byUid;
  }, [progress.evidence]);
  const indicators = new Map(questions.map(question => {
    const local = activity?.owner === owner ? activity.values[question.uid] : undefined;
    const status = questionIndicator(question, latest.get(question.uid), { ...drafts[question.uid], ...local }, account.records?.[question.uid]);
    return [question.uid, { ...status, saved: account.saved(question.uid) }];
  }));

  const bookmarkUrl = topic.api + "/question-bookmark?" + new URLSearchParams({ uid: current.uid, version: topic.version });
  const saved = account.saved(current.uid);
  const returnPath = topic.path + "?" + new URLSearchParams({ [section === "challenge" ? "exam" : "item"]: current.uid }) + "#" + section;
  const controls = <>
    {sessionReady && !lens && (actor
      ? <><ErrorNotice error={account.error} />{account.error ? <Button variant="outline" onClick={account.refresh}>Retry question status</Button>
        : saved !== undefined && <ActionButton key={current.uid} secondary label={saved ? "Remove bookmark" : "Save question"}
          action={async () => {
            const result = await api<{ bookmarked: boolean }>(bookmarkUrl, "POST", { selected: !saved });
            account.update(current.uid, result.bookmarked);
          }} />}</>
      : <ButtonLink href={authHref("login", returnPath)} variant="text">Sign in to save</ButtonLink>)}
    {!lens && !lesson.draft && !lesson.practicePaper && <StageSevenShare key={current.uid} path={topic.path} questionPath={returnPath}
      questionNumber={questions.findIndex(question => question.uid === current.uid) + 1} />}
    {display && !display.toolbar && !stageSeven && <>
      <Button variant="outline" onClick={display.toggleFocus}>{display.focused ? "Exit focus" : "Focus mode"}</Button>
      <Button variant="outline" onClick={display.screen === "normal" ? display.enterFullscreen : display.exitFullscreen}>
        {display.screen === "normal" ? "Fullscreen" : "Exit fullscreen"}
      </Button>
    </>}
  </>;
  return <QuestionViewer questions={questions} selected={current} onSelect={choose} controls={controls} resume={resume} compact={stageSeven || display?.toolbar}
    indicators={sessionReady && !lens ? indicators : new Map()}
    textbook={TextbookQuestions} textbookProps={{ topic, questions, cache }}>
    {(question, heading) => <>
      {prerequisites(question.family)}
      {teacher ? <TeacherLessonQuestion key={question.uid} topic={topic} q={question} heading={heading} />
        : <SelectedQuestion key={topic.version + ":" + question.uid + ":" + owner} cache={cache}
          topic={topic} q={question} heading={heading} enabled={enabled} reportReady={reportReady}
          onActivity={change => {
            if (lens) return;
            remember?.(question.uid);
            if (change.attempted) setActivity(previous => {
              const values = previous?.owner === owner ? previous.values : {};
              return { owner, values: { ...values, [question.uid]: { ...values[question.uid], ...change } } };
            });
          }}
          onResult={(event, result) => onResult(question, event, result)} />}
      {topic.lessonId === "lower-0862-s7-polygons-symmetry" && <SymmetryNext uid={question.uid} />}
    </>}
  </QuestionViewer>;
}

function questionDraftActivity(topic: QuadraticTopic, questions: SquareQuestionSummary[], owner: string) {
  const drafts: Record<string, QuestionActivity> = {};
  if (typeof localStorage === "undefined") return drafts;
  for (const question of questions) {
    const versions = topic.revisedQuestions?.includes(question.uid) ? [] : topic.compatibleVersions ?? [];
    const keys = [topic.version, ...versions].map(version => topic.storage + ".draft." + owner + "." + version + "." + question.uid);
    try {
      const draft = JSON.parse(firstStoredValue(localStorage, keys) ?? "null");
      const support = question.manual ? JSON.parse(firstStoredValue(localStorage, keys.map(key => key + ".support")) ?? "null") : null;
      if (draft?.attempted || Number.isFinite(draft?.checkedAt) || support?.access === "paper" || Number.isInteger(support?.points)) {
        drafts[question.uid] = { attempted: true, selfPoints: support?.points };
      }
    } catch { /* A damaged local draft does not affect other questions. */ }
  }
  return drafts;
}

export function SquareExamViewer(props: SetProps & { cache: Map<string, SquareQuestion> }) {
  const { lesson, sessionReady } = props;
  const [selected, setSelected] = useState(lesson.initialExamUid);
  const [resume, setResume] = useState<string>();
  const actor = useContext(ActorContext), lens = useView();
  const { topic } = lesson;
  const questions = lesson.questions.filter(q => isExamQuestion(q) && (!q.variantIndex || q.uid === selected));
  const current = questions.find(q => q.uid === selected) ?? questions[0];
  const storageKey = topic.storage + ".resume.exam." + (actor?.id ?? "guest") + "." + topic.version;

  function remember(uid: string) {
    if (!sessionReady || lens) return;
    try { localStorage.setItem(storageKey, uid); } catch { /* Resume is optional when storage is disabled. */ }
    setResume(uid);
  }

  function choose(uid: string) {
    if (uid === current?.uid) return;
    const url = new URL(window.location.href);
    url.searchParams.set("exam", uid);
    url.hash = "challenge";
    window.history.pushState(null, "", url);
    setSelected(uid);
    remember(uid);
  }

  useEffect(() => {
    if (!sessionReady || lens || new URLSearchParams(location.search).has("exam")) return;
    try {
      const uid = localStorage.getItem(storageKey);
      // eslint-disable-next-line react-hooks/set-state-in-effect -- Resume reads browser-only, account-scoped storage.
      setResume(lesson.questions.some(q => q.uid === uid && isExamQuestion(q) && !q.variantIndex) ? uid! : undefined);
    } catch { /* Storage can be disabled. */ }
  }, [storageKey, sessionReady, lens, lesson.questions]);

  useEffect(() => {
    const onHistory = () => setSelected(new URLSearchParams(location.search).get("exam") ?? undefined);
    window.addEventListener("popstate", onHistory);
    return () => window.removeEventListener("popstate", onHistory);
  }, []);

  return current ? <SquareSetViewer {...props} section="challenge" questions={questions} current={current}
    choose={choose} resume={resume} remember={remember} /> : null;
}
