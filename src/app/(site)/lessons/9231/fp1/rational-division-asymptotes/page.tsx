import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fp1RationalDivisionDeck} from "@/lib/public-fp1-rational-division-asymptotes-deck";

export const metadata:Metadata={
  title:fp1RationalDivisionDeck.name+" · 9231 Further Pure Mathematics 1 | Maths4U Arena",
  description:"Use exact division to justify horizontal and oblique asymptotes, measure signed vertical gaps and reconstruct rational curves from given features.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fp1RationalDivisionDeck}/>;
}
