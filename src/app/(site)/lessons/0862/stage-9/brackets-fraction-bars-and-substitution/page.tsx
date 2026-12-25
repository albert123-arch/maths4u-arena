import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {bracketsBars9Deck} from "@/lib/public-s9-brackets-fraction-bars-and-substitution-deck";

export const metadata:Metadata={
  title:bracketsBars9Deck.name+" · Stage 9 Mathematics 0862 | Maths4U Arena",
  description:"Check the first error, change the grouping of a fraction and compare expressions at positive and negative inputs.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={bracketsBars9Deck}/>;
}
