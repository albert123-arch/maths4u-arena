import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {amInverseGraphsDeck} from "@/lib/public-am-inverse-graphs-deck";

export const metadata:Metadata={
  title:amInverseGraphsDeck.name+" · Additional Mathematics 0606 | Maths4U Arena",
  description:"Reflect points, segments, restricted parabolas and half-turns in the line y = x, then distinguish fixed points from shared points.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={amInverseGraphsDeck}/>;
}
