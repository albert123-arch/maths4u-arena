import { measurementTier, measurementTitles, type MeasurementTopic } from "@/lib/measurement-index";
import { initialCase, setups } from "@/lib/measurement-labs";
import { measurementLessons } from "@/lib/measurement-lessons";
import { MeasureDrawing } from "./measurement-drawing";
import { LessonFormula as M } from "./lesson-formula";
import { ButtonLink } from "./controls";
import { PrintRevision } from "./print-revision";
import styles from "./study-revision.module.css";
import sheet from "./lesson-summary.module.css";
import panel from "./measurement.module.css";

export function MeasurementSummary({path,topic}:{path:string;topic:MeasurementTopic}) {
  const lesson=measurementLessons[topic],i=initialCase(topic);
  return <main className={styles.revisionPage}>
    <div className={styles.toolbar}>
      <ButtonLink href={path+"#measure-lesson"}>← Back to the lesson</ButtonLink>
      <PrintRevision/>
    </div>
    <article className={styles.sheet}>
      <header className={styles.heading}><p>0580 · Mensuration · {measurementTier(topic)}</p><h1>{measurementTitles[topic]}</h1></header>
      <div className={sheet.body}>
        <h2>{lesson.title}</h2>
        <div className={sheet.pair}>
          <div>
            <MeasureDrawing topic={topic} index={i}/>
            <small>{setups[topic].label} · {setups[topic].options[i]}</small>
          </div>
          <div><p>{lesson.reminder}</p><p>{lesson.explain}</p></div>
        </div>
        <p className={panel.math}><M tex={lesson.rule}/></p>
        <h2>Worked example</h2>
        <p>{lesson.example}</p>
        <ol className={panel.steps}>{lesson.working.map(([reason,tex])=><li key={tex}>
          <p>{reason}</p><div className={panel.math}><M tex={tex}/></div>
        </li>)}</ol>
        <aside><strong>Check your work</strong><p>{lesson.mistake}</p></aside>
      </div>
      <footer className={styles.footer}><span>Maths4U</span><span>arena.maths4u.sbs</span></footer>
    </article>
  </main>;
}
