import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {circlesDeck} from "@/lib/public-circles-deck";

export const metadata:Metadata={
  title:circlesDeck.name+" · IGCSE Mathematics 0580 | Maths4U Arena",
  description:"Draw and describe arcs, chords, sectors and segments. Investigate a radius at a tangent and angles in a semicircle.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={circlesDeck}/>;
}
