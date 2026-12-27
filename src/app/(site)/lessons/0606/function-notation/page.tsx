import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {amFunctionNotationDeck} from "@/lib/public-am-function-notation-deck";

export const metadata:Metadata={
  title:amFunctionNotationDeck.name+" · Additional Mathematics 0606 | Maths4U Arena",
  description:"Substitute signed and algebraic inputs, read a table and distinguish composition, inverse and reciprocal notation.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={amFunctionNotationDeck}/>;
}
