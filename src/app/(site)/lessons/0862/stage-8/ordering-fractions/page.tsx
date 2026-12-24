import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {lineOrderingDeck} from "@/lib/public-s8-ordering-fractions-deck";

export const metadata:Metadata={
  title:lineOrderingDeck.name+" · Stage 8 Mathematics 0862 | Maths4U Arena",
  description:"Zoom into signed intervals, compare fractions with decimals and find exact rates between two targets.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={lineOrderingDeck}/>;
}
