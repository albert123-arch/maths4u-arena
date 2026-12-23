import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fractionStrategiesDeck} from "@/lib/public-s7-fraction-strategies-deck";

export const metadata:Metadata={
  title:fractionStrategiesDeck.name+" · Stage 7 Mathematics 0862 | Maths4U Arena",
  description:"Simplify fractional products using common factors, complements and equal shares. Test the effect of brackets.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fractionStrategiesDeck}/>;
}
