import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {frequencyDeck} from "@/lib/public-frequency-deck";

export const metadata:Metadata={
  title:frequencyDeck.name+" · IGCSE Mathematics 0580 | Maths4U Arena",
  description:"Recover totals, track middle ranks and read split stems with interactive frequency tables for ungrouped 0580 data.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={frequencyDeck}/>;
}
