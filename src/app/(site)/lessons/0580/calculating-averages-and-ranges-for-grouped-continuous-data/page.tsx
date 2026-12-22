import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {groupedDeck} from "@/lib/public-grouped-deck";

export const metadata:Metadata={
  title:groupedDeck.name+" · IGCSE Mathematics 0580 | Maths4U Arena",
  description:"Investigate continuous classes, midpoint estimates, modal classes and limits on ranges by moving observations inside their intervals.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={groupedDeck}/>;
}
