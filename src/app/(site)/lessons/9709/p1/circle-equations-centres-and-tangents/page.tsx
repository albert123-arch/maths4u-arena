import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {p1CirclesDeck} from "@/lib/public-p1-circles-deck";

export const metadata:Metadata={
  title:p1CirclesDeck.name+" · 9709 Pure Mathematics 1 | Maths4U Arena",
  description:"Build and recover circle equations, test points, move the centre along a perpendicular bisector and construct a tangent at a known point.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={p1CirclesDeck}/>;
}
