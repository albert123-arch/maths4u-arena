import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {rearrangementDeck} from "@/lib/public-rearrangement-deck";

export const metadata:Metadata={
  title:rearrangementDeck.name+" · IGCSE Mathematics 0580 | Maths4U Arena",
  description:"Change the subject, test restrictions, compare square-root formulas and check each result by substitution.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={rearrangementDeck}/>;
}
