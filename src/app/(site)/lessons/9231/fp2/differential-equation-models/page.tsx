import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fp2EquationModelsDeck} from "@/lib/public-fp2-differential-equation-models-deck";

export const metadata:Metadata={
  title:fp2EquationModelsDeck.name+" · 9231 Further Pure Mathematics 2 | Maths4U Arena",
  description:"Form rate equations with units, locate peak values and distinguish equilibrium from persistent oscillation.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fp2EquationModelsDeck}/>;
}
