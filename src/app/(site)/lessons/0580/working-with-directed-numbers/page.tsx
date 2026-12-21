import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {directedDeck} from "@/lib/public-directed-deck";

export const metadata:Metadata={
  title:directedDeck.name+" · IGCSE Mathematics 0580 | Maths4U Arena",
  description:"Move along a number line, interpret a temperature trace and convert between local clocks using signed changes.",
  robots:{index:false,follow:true}
};

export default function DirectedNumbersLesson(){
  return <LessonPage deck={directedDeck}/>;
}
