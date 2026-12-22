import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {trigProblemsDeck} from "@/lib/public-trig-problems-deck";

export const metadata:Metadata={
  title:trigProblemsDeck.name+" · IGCSE Mathematics 0580 | Maths4U Arena",
  description:"Model a lifting bridge, measure elevation and depression, rotate a square pyramid and find areas of regular polygons in a public 60-minute 0580 lesson.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={trigProblemsDeck}/>;
}
