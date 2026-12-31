import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fp2LinkedComplexDeck} from "@/lib/public-fp2-mixed-complex-problems-deck";

export const metadata:Metadata={
  title:fp2LinkedComplexDeck.name+" · 9231 Further Pure Mathematics 2 | Maths4U Arena",
  description:"Link powers to branches, trigonometric roots to real factors, and the same complex base to several exact sums.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fp2LinkedComplexDeck}/>;
}
