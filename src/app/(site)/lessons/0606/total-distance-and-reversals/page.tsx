import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {amMotionDistanceDeck} from "@/lib/public-am-motion-distance-deck";

export const metadata:Metadata={
  title:amMotionDistanceDeck.name+" · Additional Mathematics 0606 | Maths4U Arena",
  description:"Trace each leg of a straight-line journey, turn a velocity graph into speed and compare total distance, displacement and average rates.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={amMotionDistanceDeck}/>;
}
