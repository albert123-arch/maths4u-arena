import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {s2ErrorTypesDeck as deck} from "@/lib/public-s2-types-of-error-deck";

export const metadata:Metadata={
  title:deck.name+" · 9709 Probability & Statistics 2 | Maths4U Arena",
  description:"Distinguish false alarms from missed changes with an interactive decision table, exact count distributions and repeated inspections.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={deck}/>;
}
