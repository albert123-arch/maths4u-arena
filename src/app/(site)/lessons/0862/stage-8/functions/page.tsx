import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {contextFunctions8Deck} from "@/lib/public-s8-functions-deck";

export const metadata:Metadata={
  title:contextFunctions8Deck.name+" · Stage 8 Mathematics 0862 | Maths4U Arena",
  description:"Move between straight-line rules, graphs and stories. Model fees, production, travel and the limits of a draining tank.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={contextFunctions8Deck}/>;
}
