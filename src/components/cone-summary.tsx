import { coneRules } from "@/lib/cone-lesson";
import { ConeSection, ConeNet, ConePour } from "./cone-figures";
import { LessonFormula as M } from "./lesson-formula";
import { ButtonLink } from "./controls";
import { PrintRevision } from "./print-revision";
import styles from "./study-revision.module.css";
import sheet from "./lesson-summary.module.css";

export function ConeSummary({ path }: { path: string }) {
  return <main className={styles.revisionPage}>
    <div className={styles.toolbar}>
      <ButtonLink href={path+"#cone-lesson"}>← Back to the lesson</ButtonLink>
      <PrintRevision />
    </div>
    <article className={styles.sheet}>
      <header className={styles.heading}>
        <p>IGCSE Mathematics 0580 · Mensuration · Core &amp; Extended</p>
        <h1>Cones · Which height matters?</h1>
      </header>
      <div className={sheet.body}>
        <h2>1. Take a section through the axis</h2>
        <div className={sheet.pair}>
          <ConeSection r={3} h={4}/>
          <div>
            <p>For a right circular cone, O is the centre of the base and A is directly above it.</p>
            <p>OB is the radius <M tex={"r"}/>. AO is the perpendicular height <M tex={"h"}/>. AB is the slant height <M tex={"\\ell"}/>.</p>
            <M tex={coneRules.triangle}/>
          </div>
        </div>
        <h2>2. Fill the space</h2>
        <div className={sheet.pair}>
          <ConePour height={8} turns={25} pours={1}/>
          <div>
            <p>Three equal cone measures fill a cylinder of the same radius and height.</p>
            <M tex={coneRules.volume}/>
            <p>With radius fixed at 6 cm, doubling the height doubles both volumes.</p>
          </div>
        </div>
        <table>
          <thead><tr><th scope="col">Height</th><th scope="col">Cone volume</th><th scope="col">Cylinder volume</th></tr></thead>
          <tbody>{[8,16].map(h=><tr key={h}><th scope="row">{h} cm</th>
            <td><M tex={12*h+"\\pi"}/> cm³</td><td><M tex={36*h+"\\pi"}/> cm³</td></tr>)}</tbody>
        </table>
        <h2>3. Cover the surface</h2>
        <div className={sheet.pair}>
          <ConeNet opening={100} base />
          <div>
            <p>The cut edge becomes a sector radius. The arc stays <M tex={"2\\pi r"}/> long. Its fraction of the circle is <M tex={"\\frac{r}{\\ell}"}/>.</p>
            <p><M tex={coneRules.curved}/></p>
            <p><M tex={coneRules.total}/></p>
            <p>Include the base only when it is covered.</p>
          </div>
        </div>
        <p><strong>Right square pyramid</strong> · For base side <M tex="a"/>, vertical height <M tex="h"/> and triangular face height <M tex="s"/>, use <M tex="V=a^2h/3"/> and <M tex="S=a^2+2as"/>.</p>
        <aside>
          <strong>Check with a 3–4–5 triangle</strong>
          <p>For radius 3 cm and height 4 cm the slant height is 5 cm. The volume is <M tex={"12\\pi"}/> cm³, the curved area is <M tex={"15\\pi"}/> cm² and the closed surface area is <M tex={"24\\pi"}/> cm².</p>
        </aside>
      </div>
      <footer className={styles.footer}><span>Maths4U</span><span>arena.maths4u.sbs</span></footer>
    </article>
  </main>;
}
