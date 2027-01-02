import {lessonBook,type Deck} from "@/lib/public-lesson";
import {Text} from "./text";
import s from "./s2-reader.module.css";

export {StandaloneReader as S2Reader};
export function StandaloneReader({deck,revision}:{deck:Deck;revision:boolean}){
  const book=lessonBook(deck);
  const {name,section,path,groups,examples,notes,reader,fullLesson}=deck;
  const title=<header>
    <p className={s.kicker}>{book.code} · {book.title} · {section}</p>
    <h1>{name}</h1>
    <p><Text value={deck.objective}/></p>
  </header>;
  if(revision)return <main className={s.sheet}>
    <nav><a href={reader+"#notes"}>Lesson notes</a><a href={reader+"#practice"}>Practice</a></nav>
    <article>{title}
      <h2>Revision sheet</h2>
      <dl>{notes?.map(([topic,line])=><div key={topic}>
        <dt>{topic}</dt><dd><Text value={line}/></dd>
      </div>)}</dl>
      <h2>{examples[0][0]}</h2><p><Text value={examples[0][1]}/></p>
      <h2>Try on paper</h2>
      {fullLesson.slice(-3).map(q=><p key={q.n}><b>{q.n}. </b><Text value={q.prompt}/>
        {q.choices?.map((c,i)=><span key={c}> ({i+1}) <Text value={c}/></span>)}</p>)}
      <p className={s.answer}><b>Check </b>{fullLesson.slice(-3).map(q=><span key={q.n}>{q.n}. <Text value={q.answer.replaceAll(",",", ")}/>　</span>)}</p>
    </article>
  </main>;
  return <main className={s.reader}>
    <nav aria-label="Lesson navigation">
      <a href={"/lessons#"+book.store+"/"+section.split(".")[0]}>All lessons</a>
      <a href={path+"#contents"}>Contents</a>
      <a href="#practice">Practice</a>
      <a href={reader+"?view=revision"}>Revision sheet</a>
    </nav>
    <article id="notes">
      {title}
      <a className={s.start} href={path+"#show/60"}>{name} · Start 60 min lesson →</a>
      <p className={s.hook}><Text value={deck.hook}/></p>
      {groups.map((g,i)=><section key={g.title}>
        <h2>{g.title}</h2>
        <p><Text value={g.aim}/></p>
        <div className={s.example}>
          <h3>{examples[i][0]}</h3>
          <p><Text value={examples[i][1]}/></p>
          <a href={path+"#show/full/"+g.start}>Explore the model →</a>
        </div>
      </section>)}
      <section id="practice">
        <h2>Practice</h2>
        <p>Work on paper and open the solution, or use the interactive question to check your answer.</p>
        {fullLesson.map(q=><section id={"q"+q.n} key={q.n}>
          <h3>Question {q.n} of {fullLesson.length}</h3>
          <h4>{q.title}</h4>
          <p><Text value={q.prompt}/></p>
          {q.choices&&<ol type="A">{q.choices.map(c=><li key={c}><Text value={c}/></li>)}</ol>}
          <a href={path+"#show/full/"+q.n}>Try question {q.n} →</a>
          <details><summary>Worked solution</summary>
            {q.steps.map(step=><p key={step}><Text value={step}/></p>)}
          </details>
        </section>)}
      </section>
      <section><h2>Independent work</h2><p><Text value={deck.homework}/></p>
        <a href="#notes">Back to notes ↑</a>
      </section>
    </article>
  </main>;
}
