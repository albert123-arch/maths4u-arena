import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {integerProductsDeck} from "@/lib/public-s7-integer-products-deck";

export const metadata:Metadata={
  title:integerProductsDeck.name+" · Stage 7 Mathematics 0862 | Maths4U Arena",
  description:"Explore negative steps, inverse calculations, division wheels and product squares in a 60-minute Stage 7 lesson with worked answers.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={integerProductsDeck}/>;
}
