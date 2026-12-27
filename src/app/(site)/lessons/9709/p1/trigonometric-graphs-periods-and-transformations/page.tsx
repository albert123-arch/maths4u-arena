import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {p1TrigGraphsDeck} from "@/lib/public-p1-trig-graphs-deck";

export const metadata:Metadata={
  title:p1TrigGraphsDeck.name+" · 9709 Pure Mathematics 1 | Maths4U Arena",
  description:"Trace a rotation, compare transformed sine and cosine curves, find the breaks in tangent graphs and build a periodic depth model.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={p1TrigGraphsDeck}/>;
}
