import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fp2RadicalSubstitutionsDeck} from "@/lib/public-fp2-radical-substitutions-deck";

export const metadata:Metadata={
  title:fp2RadicalSubstitutionsDeck.name+" · 9231 Further Pure Mathematics 2 | Maths4U Arena",
  description:"Compare equal integrals before and after a substitution. Transform radicals, intervals and shifted quadratics with explicit branch checks.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fp2RadicalSubstitutionsDeck}/>;
}
