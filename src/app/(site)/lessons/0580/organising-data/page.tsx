import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {organisingDeck} from "@/lib/public-organising-deck";

export const metadata:Metadata={
  title:organisingDeck.name+" · IGCSE Mathematics 0580 | Maths4U Arena",
  description:"Move from raw observations to tallies, groups, keyed stem-and-leaf diagrams and two-way tables. Compare results in context.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={organisingDeck}/>;
}
