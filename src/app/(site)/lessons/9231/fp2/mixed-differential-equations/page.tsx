import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fp2MixedEquationsDeck} from "@/lib/public-fp2-mixed-differential-equations-deck";

export const metadata:Metadata={
  title:fp2MixedEquationsDeck.name+" · 9231 Further Pure Mathematics 2 | Maths4U Arena",
  description:"Choose methods for linked differential equations, fit measured values and defend conclusions about signs, stationary points and limits.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fp2MixedEquationsDeck}/>;
}
