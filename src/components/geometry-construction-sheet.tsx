import { ButtonLink } from "./controls";
import { PrintRevision } from "./print-revision";
import styles from "./study-revision.module.css";

export function GeometryConstructionSheet({sides:[ab,ac,bc],path}: {
  sides: readonly [number,number,number];
  path: string;
}) {
  const left=30, right=left+ab*10, baseline=97;
  return <main className={styles.revisionPage}>
    <div className={styles.toolbar}><ButtonLink href={path+"#notes"}>← Back to the lesson</ButtonLink><PrintRevision /></div>
    <article className={styles.sheet}>
      <header className={styles.heading}><p>Cambridge IGCSE Mathematics 0580 · Geometry</p><h1>Ruler and compass construction</h1></header>
      <p>Construct triangle ABC using a ruler and compasses. AB is {ab} cm, AC is {ac} cm and BC is {bc} cm. Work above AB and leave both compass arcs visible.</p>
      <p>Print on A4 at actual size (100%). Check that the calibration bar measures 5 cm with your ruler before starting.</p>
      <svg viewBox="0 0 160 133" width="160mm" height="133mm" className={styles.constructionGrid}
        aria-label={`Construction workspace with a ${ab} cm base AB and 5 cm calibration bar`} role="img">
        <rect x="1" y="1" width="158" height="106" fill="none" stroke="#bbc5d2" strokeWidth=".3" />
        <path d={`M${left} ${baseline}H${right}`} stroke="#16263a" strokeWidth=".35" data-construction-base />
        <circle cx={left} cy={baseline} r=".55" /><circle cx={right} cy={baseline} r=".55" />
        <text x={left-2.8} y={baseline+5} fontSize="3.7">A</text><text x={right+1.2} y={baseline+5} fontSize="3.7">B</text>
        <path d="M5 116v5m0-2.5h50m0-2.5v5" stroke="#16263a" strokeWidth=".45" fill="none" data-construction-calibration />
        <text x="5" y="126" fontSize="3.7">Calibration · 5 cm</text>
      </svg>
    </article>
  </main>;
}
