import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {m1PositionGraphsDeck} from "@/lib/public-m1-position-time-graphs-deck";

export const metadata:Metadata={
  title:m1PositionGraphsDeck.name+" · 9709 Mechanics | Maths4U Arena",
  description:"Run a motion clock, compare position, distance and displacement, and read velocity from straight segments and tangents.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={m1PositionGraphsDeck}/>;
}
