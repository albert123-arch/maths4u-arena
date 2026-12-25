import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {termination9Deck} from "@/lib/public-s9-recurring-and-terminating-decimals-deck";

export const metadata:Metadata={
  title:termination9Deck.name+" · Stage 9 Mathematics 0862 | Maths4U Arena",
  description:"Use written division and simplified denominators to predict decimal patterns and test conjectures.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={termination9Deck}/>;
}
