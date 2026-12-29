import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fp1InductionMixedDeck} from "@/lib/public-fp1-induction-mixed-deck";

export const metadata:Metadata={
  title:fp1InductionMixedDeck.name+" · 9231 Further Pure Mathematics 1 | Maths4U Arena",
  description:"Test conjectures, prove them by induction and use each result in a linked question on sums, divisibility, matrices, derivatives or bounds.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fp1InductionMixedDeck}/>;
}
