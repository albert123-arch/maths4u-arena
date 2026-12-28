import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {p3ComplexRootsDeck} from "@/lib/public-p3-complex-roots-deck";

export const metadata:Metadata={
  title:p3ComplexRootsDeck.name+" · 9709 Pure Mathematics 3 | Maths4U Arena",
  description:"Form a quadratic from conjugate roots, solve real cubics and quartics, and find both square roots of a complex number with exact working.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={p3ComplexRootsDeck}/>;
}
