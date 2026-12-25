import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {inverse9Deck} from "@/lib/public-s9-multiplication-and-division-deck";

export const metadata:Metadata={
  title:inverse9Deck.name+" · Stage 9 Mathematics 0862 | Maths4U Arena",
  description:"Use cancellation, reciprocals and powers in exact calculations and investigate moving gaps and decimal measures.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={inverse9Deck}/>;
}
