import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {decimalDivisionDeck} from "@/lib/public-s7-decimal-division-deck";

export const metadata:Metadata={
  title:decimalDivisionDeck.name+" · Stage 7 Mathematics 0862 | Maths4U Arena",
  description:"Follow each digit of a decimal division, test answers by multiplication and create a calculation with five rolls of a die.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={decimalDivisionDeck}/>;
}
