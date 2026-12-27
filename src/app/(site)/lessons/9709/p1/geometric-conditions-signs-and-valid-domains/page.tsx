import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {p1GpConditionsDeck} from "@/lib/public-p1-gp-conditions-deck";

export const metadata:Metadata={
  title:p1GpConditionsDeck.name+" · 9709 Pure Mathematics 1 | Maths4U Arena",
  description:"Test both multiplications in a geometric progression, track lost zero cases and check valid angles, signs and convergence.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={p1GpConditionsDeck}/>;
}
