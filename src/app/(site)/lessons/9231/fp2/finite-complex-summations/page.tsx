import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fp2FiniteComplexSumsDeck} from "@/lib/public-fp2-finite-complex-summations-deck";

export const metadata:Metadata={
  title:fp2FiniteComplexSumsDeck.name+" · 9231 Further Pure Mathematics 2 | Maths4U Arena",
  description:"Turn two trigonometric sums into one geometric walk, track the starting index and recover both coordinates.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fp2FiniteComplexSumsDeck}/>;
}
