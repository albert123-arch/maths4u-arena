import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {amLineSystemsDeck} from "@/lib/public-am-line-systems-deck";

export const metadata:Metadata={
  title:amLineSystemsDeck.name+" · Additional Mathematics 0606 | Maths4U Arena",
  description:"Solve simultaneous linear and non-linear equations by substitution, pair the coordinates and check intersections, tangents and chords.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={amLineSystemsDeck}/>;
}
