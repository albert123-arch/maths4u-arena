import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {ratioScaleDeck} from "@/lib/public-ratio-and-scale-deck";

export const metadata:Metadata={
  title:ratioScaleDeck.name+" · IGCSE Mathematics 0580 | Maths4U Arena",
  description:"Reverse a scale, measure routes and compare the inside and outside dimensions of a floor plan.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={ratioScaleDeck}/>;
}
