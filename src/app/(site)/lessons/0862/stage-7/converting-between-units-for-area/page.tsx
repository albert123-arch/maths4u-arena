import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {areaUnitsDeck} from "@/lib/public-s7-converting-between-units-for-area-deck";

export const metadata:Metadata={
  title:areaUnitsDeck.name+" · Stage 7 Mathematics 0862 | Maths4U Arena",
  description:"Build square units row by row, read scale plans and work out the area of a tiled floor with a corner removed.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={areaUnitsDeck}/>;
}
