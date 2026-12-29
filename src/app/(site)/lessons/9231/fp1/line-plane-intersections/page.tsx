import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fp1IntersectionsDeck} from "@/lib/public-fp1-line-plane-intersections-deck";

export const metadata:Metadata={
  title:fp1IntersectionsDeck.name+" · 9231 Further Pure Mathematics 1 | Maths4U Arena",
  description:"Distinguish a contained line from a single crossing. Change two planes, build their common line and check a zero coefficient before dividing.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fp1IntersectionsDeck}/>;
}
