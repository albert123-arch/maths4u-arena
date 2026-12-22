import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {intersectionsDeck} from "@/lib/public-curve-intersections-deck";

export const metadata:Metadata={
  title:intersectionsDeck.name+" · IGCSE Mathematics 0580 | Maths4U Arena",
  description:"Read and check pairs of coordinates where a line meets a parabola or a reciprocal graph on a common grid.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={intersectionsDeck}/>;
}
