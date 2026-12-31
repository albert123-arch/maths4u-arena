import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fmCombinedDeck} from "@/lib/public-fm-combined-mechanics-deck";

export const metadata:Metadata={
  title:fmCombinedDeck.name+" · 9231 Further Mechanics | Maths4U Arena",
  description:"Transfer collision velocities to flight, elastic compression, circular contact and resistive motion.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fmCombinedDeck}/>;
}
