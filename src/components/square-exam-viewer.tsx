"use client";

import { useContext, useEffect, useState, type ReactNode } from "react";
import { authHref } from "@/lib/auth-navigation";
import { isExamQuestion } from "@/lib/question-viewer-model";
import type { CheckEvent, CheckResult, QuadraticTopic, SquareLesson, SquareQuestion, SquareQuestionSummary } from "@/lib/square-model";
import { ActionButton, ActorContext, api, ErrorNotice, useResource } from "./ui";
import { Button, ButtonLink } from "./controls";
import { ReaderDisplayContext } from "./reader-display";
import { useView } from "./view-state";
import { SelectedQuestion, TeacherLessonQuestion } from "./square-question";
import { QuestionViewer } from "./question-viewer";

function QuestionBookmark({ topic, uid }: { topic: QuadraticTopic; uid: string }) {
  const resource = topic.api + "/question-bookmark?" + new URLSearchParams({ uid, version: topic.version });
  const { data, error } = useResource<{ bookmarked: boolean }>(resource);
  const [changed, setChanged] = useState<boolean>();
  const saved = changed ?? data?.bookmarked;
  return <>
    <ErrorNotice error={error} />
    {saved !== undefined && <ActionButton secondary label={saved ? "Remove bookmark" : "Save question"}
      action={async () => {
        const response = await api<{ bookmarked: boolean }>(resource, "POST", { selected: !saved });
        setChanged(response.bookmarked);
      }} />}
  </>;
}

export function SquareExamViewer({ lesson, sessionReady, enabled, prerequisites, onResult }: {
  lesson: SquareLesson<SquareQuestionSummary>;
  sessionReady: boolean;
  enabled: boolean;
  prerequisites: (family: string) => ReactNode;
  onResult: (question: SquareQuestionSummary, event: CheckEvent, result: CheckResult) => Promise<void>;
}) {
  const [selected, setSelected] = useState(lesson.initialExamUid);
  const [cache] = useState(() => new Map<string, SquareQuestion>());
  const actor = useContext(ActorContext), display = useContext(ReaderDisplayContext), lens = useView();
  const { topic } = lesson;
  const questions = lesson.questions.filter(q => isExamQuestion(q) && (!q.variantIndex || q.uid === selected));
  const current = questions.find(q => q.uid === selected) ?? questions[0];
  const teacher = !lens && actor?.roles.some(role => role.role === "TEACHER" || role.role === "ADMIN");

  function choose(uid: string) {
    if (uid === current?.uid) return;
    const url = new URL(window.location.href);
    url.searchParams.set("exam", uid);
    url.hash = "challenge";
    window.history.pushState(null, "", url);
    setSelected(uid);
  }

  useEffect(() => {
    const onHistory = () => setSelected(new URLSearchParams(location.search).get("exam") ?? undefined);
    window.addEventListener("popstate", onHistory);
    return () => window.removeEventListener("popstate", onHistory);
  }, []);

  if (!current) return null;
  const returnPath = topic.path + "?" + new URLSearchParams({ exam: current.uid }) + "#challenge";
  const controls = <>
    {sessionReady && !lens && (actor
      ? <QuestionBookmark key={actor.id + ":" + current.uid} topic={topic} uid={current.uid} />
      : <ButtonLink href={authHref("login", returnPath)} variant="text">Sign in to save</ButtonLink>)}
    {display && <>
      <Button variant="outline" onClick={display.toggleFocus}>{display.focused ? "Exit focus" : "Focus mode"}</Button>
      <Button variant="outline" onClick={display.screen === "normal" ? display.enterFullscreen : display.exitFullscreen}>
        {display.screen === "normal" ? "Fullscreen" : "Exit fullscreen"}
      </Button>
    </>}
  </>;
  return <QuestionViewer questions={questions} selected={current} onSelect={choose} controls={controls}>
    {(question, heading) => <>
      {prerequisites(question.family)}
      {teacher ? <TeacherLessonQuestion key={question.uid} topic={topic} q={question} heading={heading} />
        : <SelectedQuestion key={topic.version + ":" + question.uid + ":" + (actor?.id ?? "guest")} cache={cache}
          topic={topic} q={question} heading={heading} enabled={enabled} reportReady={sessionReady}
          onResult={(event, result) => onResult(question, event, result)} />}
    </>}
  </QuestionViewer>;
}
