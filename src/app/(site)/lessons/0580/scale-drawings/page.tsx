import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {scaleDrawingsDeck} from "@/lib/public-scale-drawings-deck";

export const metadata:Metadata={
  title:scaleDrawingsDeck.name+" · IGCSE Mathematics 0580 | Maths4U Arena",
  description:"Construct a plan and measure a side view using a virtual ruler, scale grids, compass arcs and 24 original questions for IGCSE Mathematics 0580.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={scaleDrawingsDeck}/>;
}
