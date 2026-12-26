import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {amTwoCirclesDeck} from "@/lib/public-am-two-circles-deck";

export const metadata:Metadata={
  title:amTwoCirclesDeck.name+" · Additional Mathematics 0606 | Maths4U Arena",
  description:"Compare two radii with the centre distance, test internal and external contact and find common chords and intersections by subtracting equations.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={amTwoCirclesDeck}/>;
}
