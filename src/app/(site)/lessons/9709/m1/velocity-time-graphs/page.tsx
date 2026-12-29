import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {m1VelocityGraphsDeck} from "@/lib/public-m1-velocity-time-graphs-deck";

export const metadata:Metadata={
  title:m1VelocityGraphsDeck.name+" · 9709 Mechanics | Maths4U Arena",
  description:"Trace velocity and signed areas, read gradients and construct a multi-stage velocity graph from a description.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={m1VelocityGraphsDeck}/>;
}
