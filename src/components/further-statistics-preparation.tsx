import Link from "next/link";
import type { furtherStatisticsPreparation } from "@/lib/further-statistics-preparation";
import { MathContent } from "./ui";

export function FurtherStatisticsPreparation({ units }: { units: ReturnType<typeof furtherStatisticsPreparation> }) {
  return <section className="card stack" id="statistics-2-preparation" aria-labelledby="further-statistics-preparation">
    <h2 id="further-statistics-preparation">Before you start Further Statistics</h2>
    <p>For Cambridge 9231 Paper 4 in 2026–2027, you need prior knowledge from 9709 Papers 1, 3, 5 and 6. <a href="https://www.cambridgeinternational.org/Images/697357-2026-2027-syllabus.pdf#page=15">Check the prior knowledge in the syllabus ↗</a></p>
    <p>Attempt each Paper 6 check on paper, then compare your answer. If you get stuck, work through the example before trying the check again. This preparation covers selected Paper 6 skills. Use the <a href="https://www.cambridgeinternational.org/Images/697427-2026-2027-syllabus.pdf#page=37">full 9709 Paper 6 syllabus ↗</a> to plan exam preparation.</p>
    <details>
      <summary>Statistics 2 diagnostic and preparation</summary>
      <ol className="stack">{units.map(unit => <li key={unit.id} id={unit.id}>
        <h3>{unit.code} {unit.title}</h3>
        <MathContent html={unit.question} />
        <details><summary>Check your answer</summary><MathContent html={unit.answer} /></details>
        <details><summary>Review the method</summary><MathContent html={unit.method} /></details>
        <Link href={unit.link.href} prefetch={false}>{unit.link.title} →</Link>
      </li>)}</ol>
    </details>
    <p>Refresh <Link href="/courses/maths4u-9709-p1/topics/orig_integration_areas">definite integration</Link>, <Link href="/courses/maths4u-9709-p3/topics/orig_9709_p3_int_substitution">substitution</Link> and <Link href="/courses/maths4u-9709-s1/topics/orig_9709_s1_norm_normal_areas">normal probabilities</Link> before starting the corresponding chapters.</p>
  </section>;
}
