"use client";

import { useState } from "react";
import type { PilotItem } from "@/lib/tutor-coach";
import { SelfCheck, type Attempt } from "./public-number/self-check";
import { Text } from "./public-number/text";
import s from "./tutor-pilot.module.css";

export default function TutorPractice({ items }: { items: PilotItem[] }) {
  const [active, setActive] = useState<string>();
  const [attempts, save] = useState<Record<string, Attempt>>({});
  const task = items.find(item => item.uid === active);
  return <section aria-label="Practice with tutor" className={s.practice} data-nosnippet="">
    <div className={s.row}>
      <strong>Practice with tutor</strong>
      {items.map(item => <button key={item.uid} type="button" aria-pressed={active === item.uid}
        onClick={() => setActive(active === item.uid ? undefined : item.uid)}>{item.title}</button>)}
    </div>
    {task && <article key={task.version}>
      <h2>{task.card.title}</h2>
      <p><Text value={task.card.prompt}/></p>
      <SelfCheck card={task.card} tutor={task} attempt={attempts[task.uid] ?? {}}
        patch={change => save(all => ({ ...all, [task.uid]: { ...all[task.uid], ...change } }))}/>
      <a href={task.lesson}>Open this question in the lesson →</a>
    </article>}
  </section>;
}
