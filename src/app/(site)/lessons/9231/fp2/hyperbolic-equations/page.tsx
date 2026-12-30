import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fp2HyperbolicEquationsDeck} from "@/lib/public-fp2-hyperbolic-equations-deck";

export const metadata:Metadata={
  title:fp2HyperbolicEquationsDeck.name+" · 9231 Further Pure Mathematics 2 | Maths4U Arena",
  description:"Filter algebraic roots using exponential, cosh, tanh and reciprocal ranges. Recover and check full real solution sets.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fp2HyperbolicEquationsDeck}/>;
}
