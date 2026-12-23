import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {decimalStrategiesDeck} from "@/lib/public-s7-decimal-strategies-deck";

export const metadata:Metadata={
  title:decimalStrategiesDeck.name+" · Stage 7 Mathematics 0862 | Maths4U Arena",
  description:"Compare equivalent calculations, critique mental methods and decide how to cover festival markings at the lowest cost.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={decimalStrategiesDeck}/>;
}
