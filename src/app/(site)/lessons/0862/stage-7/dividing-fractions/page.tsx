import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fractionDivisionDeck} from "@/lib/public-s7-fraction-division-deck";

export const metadata:Metadata={
  title:fractionDivisionDeck.name+" · Stage 7 Mathematics 0862 | Maths4U Arena",
  description:"Measure complete and partial groups, compare three methods for division and explain when to use a reciprocal.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fractionDivisionDeck}/>;
}
