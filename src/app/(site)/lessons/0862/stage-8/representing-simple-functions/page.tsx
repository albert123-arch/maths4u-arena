import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {simpleFunctions8Deck} from "@/lib/public-s8-representing-simple-functions-deck";

export const metadata:Metadata={
  title:simpleFunctions8Deck.name+" · Stage 8 Mathematics 0862 | Maths4U Arena",
  description:"Follow mapping arrows, reverse fractional function machines, and compare linear quotes using tables and equations.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={simpleFunctions8Deck}/>;
}
