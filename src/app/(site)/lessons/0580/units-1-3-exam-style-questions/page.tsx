import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {unitsExamDeck} from "@/lib/public-units-exam-style-deck";

export const metadata:Metadata={
  title:unitsExamDeck.name+" · IGCSE Mathematics 0580 | Maths4U Arena",
  description:"Use an interactive two-way table, build joined squares and justify number properties in an original 60-minute mixed assessment.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={unitsExamDeck}/>;
}
