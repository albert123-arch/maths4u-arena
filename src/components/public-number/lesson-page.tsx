import NumberShow from "./show";
import {Text} from "./text";
import type {Deck} from "@/lib/public-lesson";

import type {PilotItem} from "@/lib/tutor-coach";

export function LessonPage({deck,tutor}:{deck:Deck;tutor?:PilotItem}){
  const {name:lessonName,reader,fullLesson,groups,hour}=deck;
  return <>
    <NumberShow key={deck.id} deck={deck} tutor={tutor}/>
    <noscript>
      <main style={{maxWidth:820,margin:"auto",padding:24}}>
        <h1>{lessonName}</h1>
        <a href={reader}>Lesson notes and practice</a>
        {groups.map(g=><p key={g.title}>{g.title} · {g.min} min · Questions {g.picks.join(", ")}</p>)}
        {fullLesson.map(q=><section key={q.n}>
          <h2>{q.n} · {q.title} {hour.includes(q.n)?"· 60 min route":""}</h2>
          <p><Text value={q.prompt}/></p>
          {q.choices?.map(choice=><span key={choice}><Text value={choice}/>　</span>)}
          <details><summary>Worked solution</summary>{q.steps.map(line=><p key={line}><Text value={line}/></p>)}</details>
        </section>)}
      </main>
    </noscript>
  </>;
}
