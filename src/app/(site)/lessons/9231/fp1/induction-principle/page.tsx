import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fp1InductionPrincipleDeck} from "@/lib/public-fp1-induction-principle-deck";

export const metadata:Metadata={
  title:fp1InductionPrincipleDeck.name+" · 9231 Further Pure Mathematics 1 | Maths4U Arena",
  description:"Test the base and general step of induction with growing squares, even sums, a failed conjecture and two linked progressions.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fp1InductionPrincipleDeck}/>;
}
