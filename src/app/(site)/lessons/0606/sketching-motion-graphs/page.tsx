import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {amMotionGraphsDeck} from "@/lib/public-am-motion-graphs-deck";

export const metadata:Metadata={
  title:amMotionGraphsDeck.name+" · Additional Mathematics 0606 | Maths4U Arena",
  description:"Draw, compare and interpret displacement, velocity, speed, distance and acceleration against a shared clock. Check shapes, gradients, turns and areas.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={amMotionGraphsDeck}/>;
}
