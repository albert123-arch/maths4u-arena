import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {buildExpressionsDeck} from "@/lib/public-s8-constructing-expressions-deck";

export const metadata:Metadata={
  title:buildExpressionsDeck.name+" · Stage 8 Mathematics 0862 | Maths4U Arena",
  description:"Build a rule from words. Compare brackets and fractional coefficients, and model a frame or a price list.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={buildExpressionsDeck}/>;
}
