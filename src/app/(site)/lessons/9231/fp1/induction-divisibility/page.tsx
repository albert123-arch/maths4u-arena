import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fp1InductionDivisibilityDeck} from "@/lib/public-fp1-induction-divisibility-deck";

export const metadata:Metadata={
  title:fp1InductionDivisibilityDeck.name+" · 9231 Further Pure Mathematics 1 | Maths4U Arena",
  description:"Find integer quotients, compare two scaled subtractions and test whether a valid divisibility step has a valid starting case.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fp1InductionDivisibilityDeck}/>;
}
