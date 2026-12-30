import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fp1MatrixEquationsDeck} from "@/lib/public-fp1-matrix-equations-deck";

export const metadata:Metadata={
  title:fp1MatrixEquationsDeck.name+" · 9231 Further Pure Mathematics 1 | Maths4U Arena",
  description:"Choose the correct side for cancellation, reverse inverse products and solve matrix equations using identities and substitution.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fp1MatrixEquationsDeck}/>;
}
