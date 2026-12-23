import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fractionProductsDeck} from "@/lib/public-s7-fraction-products-deck";

export const metadata:Metadata={
  title:fractionProductsDeck.name+" · Stage 7 Mathematics 0862 | Maths4U Arena",
  description:"Count overlaps, cancel common factors, scale a second group and compare exact products with estimated bounds.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fractionProductsDeck}/>;
}
