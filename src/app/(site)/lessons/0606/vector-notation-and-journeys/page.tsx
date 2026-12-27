import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {amVectorNotationDeck} from "@/lib/public-am-vector-notation-deck";

export const metadata:Metadata={
  title:amVectorNotationDeck.name+" · Additional Mathematics 0606 | Maths4U Arena",
  description:"Describe journeys in columns and Cartesian components. Move arrows, reverse directions and check both coordinates of a target.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={amVectorNotationDeck}/>;
}
