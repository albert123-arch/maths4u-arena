import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {p1CurveRecoveryDeck} from "@/lib/public-p1-curve-recovery-deck";

export const metadata:Metadata={
  title:p1CurveRecoveryDeck.name+" · 9709 Pure Mathematics 1 | Maths4U Arena",
  description:"Use a point, a tangent or a normal to recover a curve. Track its domain, height and gradient and verify the original conditions.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={p1CurveRecoveryDeck}/>;
}
