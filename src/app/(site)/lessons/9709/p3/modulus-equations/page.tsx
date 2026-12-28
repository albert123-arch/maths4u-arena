import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {p3ModulusEquationsDeck} from "@/lib/public-p3-modulus-equations-deck";

export const metadata:Metadata={
  title:p3ModulusEquationsDeck.name+" · 9709 Pure Mathematics 3 | Maths4U Arena",
  description:"Use two sign equations, compare linear moduli and reject invalid candidates on a signed line.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={p3ModulusEquationsDeck}/>;
}
