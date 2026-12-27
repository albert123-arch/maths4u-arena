import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {amInverseExistenceDeck} from "@/lib/public-am-inverse-existence-deck";

export const metadata:Metadata={
  title:amInverseExistenceDeck.name+" · Additional Mathematics 0606 | Maths4U Arena",
  description:"Use two inputs, reversed arrows and horizontal lines to explain why an inverse fails, then restrict quadratic and trigonometric domains.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={amInverseExistenceDeck}/>;
}
