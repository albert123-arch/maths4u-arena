import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {amCircleTangentsDeck} from "@/lib/public-am-circle-tangents-deck";

export const metadata:Metadata={
  title:amCircleTangentsDeck.name+" · Additional Mathematics 0606 | Maths4U Arena",
  description:"Construct tangent equations without calculus. Rotate a radius, test a line, find a parallel tangent and draw both tangents from an outside point.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={amCircleTangentsDeck}/>;
}
