import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {amBetweenCurvesDeck} from "@/lib/public-am-between-curves-deck";

export const metadata:Metadata={
  title:amBetweenCurvesDeck.name+" · Additional Mathematics 0606 | Maths4U Arena",
  description:"Inspect vertical strips, change the order of two graphs and calculate the exact areas between lines and curves, including two enclosed regions.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={amBetweenCurvesDeck}/>;
}
