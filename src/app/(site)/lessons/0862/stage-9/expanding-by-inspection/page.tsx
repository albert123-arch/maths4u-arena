import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {inspect9Deck} from "@/lib/public-s9-expanding-by-inspection-deck";

export const metadata:Metadata={
  title:inspect9Deck.name+" · Stage 9 Mathematics 0862 | Maths4U Arena",
  description:"Predict coefficients, recover missing widths and use a changing rectangle to explain the difference of two squares.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={inspect9Deck}/>;
}
