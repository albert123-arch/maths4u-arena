import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {p3RateEquationsDeck} from "@/lib/public-p3-forming-rate-equations-deck";

export const metadata:Metadata={
  title:p3RateEquationsDeck.name+" · 9709 Pure Mathematics 3 | Maths4U Arena",
  description:"Turn statements about rates into differential equations, fit a constant, and compare the predictions of direct, inverse and net-flow models.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={p3RateEquationsDeck}/>;
}
