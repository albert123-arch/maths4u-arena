import type { publicPilot } from "@/lib/lesson-pilots";
import { NumberNotes } from "./number-notes";
import { MirrorNotes, PrismNotes } from "./shape-notes";
import { delayModel, parabola } from "@/lib/lesson-pilot-models";
import { ButtonLink } from "./controls";
import { LessonFormula as M } from "./lesson-formula";
import { TailDiagram, RootsDiagram } from "./lesson-pilot-figures";
import { PrintRevision } from "./print-revision";
import styles from "./study-revision.module.css";
import sheet from "./lesson-summary.module.css";

function NormalNotes() {
  return <>
    <h2>1. Mark the centre, boundary and required side</h2>
    <div className={sheet.pair}>
      <TailDiagram mean={60} side="right"/>
      <div>
        <p>For <M tex="X\sim\mathrm{N}(\mu,\sigma^2)"/>, the mean is <M tex="\mu"/> and the standard deviation is <M tex="\sigma"/>. The variance is the second parameter.</p>
        <p>A journey with mean 60 minutes and standard deviation 6 minutes is late if it takes more than 66 minutes. The required area is less than half.</p>
      </div>
    </div>
    <h2>2. Standardise before using the table</h2>
    <p><M tex="Z=\frac{X-\mu}{\sigma}"/> has a standard normal distribution. The table gives the area to the left, <M tex="\Phi(z)=P(Z\le z)"/>.</p>
    <p>At 66 minutes, <M tex="z=\frac{66-60}{6}=1"/>. The right tail is <M tex="1-\Phi(1)\approx0.1587"/>.</p>
    <table>
      <thead><tr><th scope="col">Mean (min)</th><th scope="col">z at 66 min</th><th scope="col">Late probability</th></tr></thead>
      <tbody>{[60,66,72].map(m=><tr key={m}><th scope="row">{m}</th><td>{delayModel(m).z}</td><td>{delayModel(m).probability.toFixed(4)}</td></tr>)}</tbody>
    </table>
    <div className={sheet.pair}>
      <TailDiagram mean={72} side="right"/>
      <p>The cutoff stays at 66 minutes. Shifting the mean to 72 moves more of the curve past the deadline. A sample proportion can differ from the model probability.</p>
    </div>
    <h2>3. Between two limits or backwards from an area</h2>
    <p>For <M tex="a<b"/>, subtract the left areas, <M tex="P(a<Z<b)=\Phi(b)-\Phi(a)"/>. Individual points have probability zero.</p>
    <p>For a right tail of size <M tex="p"/>, first find the z-score with left area <M tex="1-p"/>. Recover the original cutoff using <M tex="c=\mu+\sigma z"/>.</p>
    <aside><strong>Check the sign</strong><p>A right tail smaller than half needs a positive z-score. A negative z-score puts the boundary below the mean.</p></aside>
  </>;
}

function RootsNotes() {
  return <>
    <h2>1. Set one side to zero</h2>
    <p>Subtract <M tex="12x"/> from both sides of <M tex="3x^2=12x"/>. Then <M tex="3x(x-4)=0"/>. Either factor can vanish, so <M tex="x=0"/> or <M tex="x=4"/>.</p>
    <p>Dividing by <M tex="x"/> loses the zero root. Dividing by 3 is safe because it cannot be zero.</p>
    <h2>2. Connect roots, graph and discriminant</h2>
    <div className={sheet.pair}>
      <RootsDiagram k={-4}/>
      <div>
        <p>The roots are the x-coordinates of the intersections with the horizontal axis. Write <M tex="x^2-4x=(x-2)^2-4"/> to read the vertex <M tex="(2,-4)"/>.</p>
        <p>For <M tex="y=(x-2)^2+k"/>, the vertex is <M tex="(2,k)"/>. The discriminant is <M tex="D=16-4(4+k)=-4k"/>.</p>
      </div>
    </div>
    <table>
      <thead><tr><th scope="col">k</th><th scope="col">D</th><th scope="col">Graph</th><th scope="col">Distinct real roots</th></tr></thead>
      <tbody>{[-4,0,3].map(k=><tr key={k}><th scope="row">{k}</th><td>{parabola(k).d}</td>
        <td>{k<0?"Crosses twice":k===0?"Touches once":"Above the axis"}</td><td>{parabola(k).roots.length}</td></tr>)}</tbody>
    </table>
    <h2>3. Choose a solving method</h2>
    <p>For <M tex="ax^2+bx+c=0"/> with <M tex="a\ne0"/>, look for two integers with sum <M tex="b"/> and product <M tex="ac"/>. Split the middle term and group.</p>
    <p><M tex="2x^2-5x-3=2x^2-6x+x-3"/> gives <M tex="(2x+1)(x-3)=0"/> when the expression is set to zero.</p>
    <p>If factors are hard to find, use <M tex="D=b^2-4ac"/> and <M tex="x=\frac{-b\pm\sqrt{D}}{2a}"/>. When <M tex="D<0"/> there are no real roots.</p>
    <aside><strong>Before you finish</strong><p>Substitute every candidate into the original equation. Reject a root only if it fails the equation or a stated restriction.</p></aside>
  </>;
}

export function PilotSummary({ path, pilot }: { path: string; pilot: NonNullable<ReturnType<typeof publicPilot>> }) {
  const notes = "topic" in pilot ? <NumberNotes topic={pilot.topic}/> : {
    area:<NormalNotes/>, roots:<RootsNotes/>, fold:<MirrorNotes/>, layers:<PrismNotes/>,
  }[pilot.prefix];
  return <main className={styles.revisionPage}>
    <div className={styles.toolbar}>
      <ButtonLink href={path+"#"+pilot.prefix+"-lesson"}>← Back to the lesson</ButtonLink>
      <PrintRevision/>
    </div>
    <article className={styles.sheet}>
      <header className={styles.heading}><p>{pilot.subject}</p><h1>{pilot.title}</h1></header>
      <div className={sheet.body}>{notes}</div>
      <footer className={styles.footer}><span>Maths4U</span><span>arena.maths4u.sbs</span></footer>
    </article>
  </main>;
}
