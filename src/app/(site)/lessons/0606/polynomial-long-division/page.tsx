import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {amLongDivisionDeck} from "@/lib/public-am-long-division-deck";

export const metadata:Metadata={
  title:amLongDivisionDeck.name+" · Additional Mathematics 0606 | Maths4U Arena",
  description:"Divide a cubic by a linear polynomial. Align powers, inspect each subtraction, rebuild the dividend and extract quadratic factors.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={amLongDivisionDeck}/>;
}
