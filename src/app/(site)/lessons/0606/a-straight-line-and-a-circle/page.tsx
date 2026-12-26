import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {amLineCircleDeck} from "@/lib/public-am-line-circle-deck";

export const metadata:Metadata={
  title:amLineCircleDeck.name+" · Additional Mathematics 0606 | Maths4U Arena",
  description:"Find both crossings of a line and a circle, connect tangency to a repeated root and investigate chord lengths and moving parallel lines.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={amLineCircleDeck}/>;
}
