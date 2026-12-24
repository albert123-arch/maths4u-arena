import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {slideShapesDeck} from "@/lib/public-s7-translating-2d-shapes-deck";

export const metadata:Metadata={
  title:slideShapesDeck.name+" · Stage 7 Mathematics 0862 | Maths4U Arena",
  description:"Match corners, identify errors, undo a translation and combine two moves into one without a grid.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={slideShapesDeck}/>;
}
