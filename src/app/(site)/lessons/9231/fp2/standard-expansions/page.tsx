import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fp2StandardExpansionsDeck} from "@/lib/public-fp2-standard-expansions-deck";

export const metadata:Metadata={
  title:fp2StandardExpansionsDeck.name+" · 9231 Further Pure Mathematics 2 | Maths4U Arena",
  description:"Select and manipulate standard expansions by substitution, products, quotient matching, differentiation and integration.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fp2StandardExpansionsDeck}/>;
}
