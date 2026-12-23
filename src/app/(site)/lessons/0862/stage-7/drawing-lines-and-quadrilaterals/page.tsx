import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {drawingQuadrilateralsDeck} from "@/lib/public-s7-drawing-quadrilaterals-deck";

export const metadata:Metadata={
  title:drawingQuadrilateralsDeck.name+" · Stage 7 Mathematics 0862 | Maths4U Arena",
  description:"Slide a set square, copy angles, construct quadrilaterals and check whether a drawing is uniquely determined.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={drawingQuadrilateralsDeck}/>;
}
