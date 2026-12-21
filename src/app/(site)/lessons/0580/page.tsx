import type { Metadata } from "next";
import NumberShow from "@/components/public-number/show";
import { fullLesson, groups, hour, lessonName, reader } from "@/lib/public-number-deck";
import { Text } from "@/components/public-number/text";

export const metadata: Metadata = {
  title: lessonName+" · IGCSE Mathematics 0580 | Maths4U Arena",
  description: "Explore number families with interactive models, compare exact values and work with place value.",
  robots: {index:false,follow:true}
};

export default function NumberLibrary(){
  return <>
    <NumberShow/>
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
