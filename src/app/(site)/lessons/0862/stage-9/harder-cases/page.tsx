import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {scaledRows9Deck} from "@/lib/public-s9-harder-cases-deck";

export const metadata:Metadata={
  title:scaledRows9Deck.name+" · Stage 9 Mathematics 0862 | Maths4U Arena",
  description:"Scale equations to match coefficients and model rectangles, prices and tiling problems.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={scaledRows9Deck}/>;
}
