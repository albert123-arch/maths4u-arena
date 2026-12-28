import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {p3LogarithmicEquationsDeck} from "@/lib/public-p3-logarithmic-equations-deck";

export const metadata:Metadata={
  title:p3LogarithmicEquationsDeck.name+" · 9709 Pure Mathematics 3 | Maths4U Arena",
  description:"Solve logarithmic equations by converting to indices, combining logarithms and substituting a single log variable.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={p3LogarithmicEquationsDeck}/>;
}
