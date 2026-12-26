import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {amPolygonsDeck} from "@/lib/public-am-polygons-deck";

export const metadata:Metadata={
  title:amPolygonsDeck.name+" · Additional Mathematics 0606 | Maths4U Arena",
  description:"Classify quadrilaterals using gradients, lengths and diagonal midpoints. Investigate area and perimeter on coordinate grids and scale drawings.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={amPolygonsDeck}/>;
}
