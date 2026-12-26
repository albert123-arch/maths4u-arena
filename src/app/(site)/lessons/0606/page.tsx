import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {amTurningDeck} from "@/lib/public-am-turning-deck";

export const metadata:Metadata={
  title:amTurningDeck.name+" · Additional Mathematics 0606 | Maths4U Arena",
  description:"Complete a quadratic square, move the vertex of a parabola and justify a maximum or minimum using the sign of the squared term.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={amTurningDeck}/>;
}
