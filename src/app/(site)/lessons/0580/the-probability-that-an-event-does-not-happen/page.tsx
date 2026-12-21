import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {complementDeck} from "@/lib/public-complement-deck";

export const metadata:Metadata={
  title:complementDeck.name+" · IGCSE Mathematics 0580 | Maths4U Arena",
  description:"Interpret an event and its complement, choose the right denominator and work backwards from an expected count.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={complementDeck}/>;
}
