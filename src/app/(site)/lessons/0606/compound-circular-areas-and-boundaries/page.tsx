import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {amCompoundCircularDeck} from "@/lib/public-am-compound-circular-deck";

export const metadata:Metadata={
  title:amCompoundCircularDeck.name+" · Additional Mathematics 0606 | Maths4U Arena",
  description:"Trace exposed arcs and straight edges, compare holes and shared sides and calculate the space between tangents and a circle.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={amCompoundCircularDeck}/>;
}
