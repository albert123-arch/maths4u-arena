import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {amParallelsDeck} from "@/lib/public-am-parallels-deck";

export const metadata:Metadata={
  title:amParallelsDeck.name+" · Additional Mathematics 0606 | Maths4U Arena",
  description:"Compare gradients, turn a step through a right angle, construct a line through a given point and explore perpendicular bisectors.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={amParallelsDeck}/>;
}
