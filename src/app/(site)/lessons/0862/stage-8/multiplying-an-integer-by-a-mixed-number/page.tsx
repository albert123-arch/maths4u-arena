import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {scaleMixedDeck} from "@/lib/public-s8-multiplying-an-integer-by-a-mixed-number-deck";

export const metadata:Metadata={
  title:scaleMixedDeck.name+" · Stage 8 Mathematics 0862 | Maths4U Arena",
  description:"Collect fractional strips, calculate rectangle areas and predict the first whole product of a mixed number.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={scaleMixedDeck}/>;
}
