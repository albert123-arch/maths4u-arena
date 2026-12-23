import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {circlesPolygonsDeck} from "@/lib/public-s7-circles-polygons-deck";

export const metadata:Metadata={
  title:circlesPolygonsDeck.name+" · Stage 7 Mathematics 0862 | Maths4U Arena",
  description:"Label six parts of a circle, construct polygons by equal steps, and identify regular shapes by sides, angles and symmetry.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={circlesPolygonsDeck}/>;
}
