import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {amTangencyDeck} from "@/lib/public-am-tangency-deck";

export const metadata:Metadata={
  title:amTangencyDeck.name+" · Additional Mathematics 0606 | Maths4U Arena",
  description:"Use the discriminant to predict how a line meets a parabola. Slide parallel lines, rotate about a point and find exact tangency conditions.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={amTangencyDeck}/>;
}
