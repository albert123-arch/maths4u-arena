import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {formulaValuesDeck} from "@/lib/public-s7-formula-values-deck";

export const metadata:Metadata={
  title:formulaValuesDeck.name+" · Stage 7 Mathematics 0862 | Maths4U Arena",
  description:"Substitute values, name the subject and use inverse operations. Explore areas, working hours and prices in a shop with two currency units.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={formulaValuesDeck}/>;
}
