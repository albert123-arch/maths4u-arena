import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {amLinearisingDeck} from "@/lib/public-am-linearising-deck";

export const metadata:Metadata={
  title:amLinearisingDeck.name+" · Additional Mathematics 0606 | Maths4U Arena",
  description:"Compare original and transformed plots. Use logarithms, reciprocals and powers to find a straight-line equation, its gradient and its intercept.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={amLinearisingDeck}/>;
}
