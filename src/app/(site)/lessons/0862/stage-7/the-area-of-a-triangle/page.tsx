import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {triangleMeasureDeck} from "@/lib/public-s7-the-area-of-a-triangle-deck";

export const metadata:Metadata={
  title:triangleMeasureDeck.name+" · Stage 7 Mathematics 0862 | Maths4U Arena",
  description:"Move a vertex past the end of the base, prove the half-product rule and compare roofs with cut-out shapes.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={triangleMeasureDeck}/>;
}
