import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {scaleShapesDeck} from "@/lib/public-s7-enlarging-shapes-deck";

export const metadata:Metadata={
  title:scaleShapesDeck.name+" · Stage 7 Mathematics 0862 | Maths4U Arena",
  description:"Use positive integer factors, enlarge from a centre, test corresponding lengths and explain how perimeter changes.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={scaleShapesDeck}/>;
}
