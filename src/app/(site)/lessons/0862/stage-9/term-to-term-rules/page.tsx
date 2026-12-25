import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {step9Deck} from "@/lib/public-s9-term-to-term-rules-deck";

export const metadata:Metadata={
  title:step9Deck.name+" · Stage 9 Mathematics 0862 | Maths4U Arena",
  description:"Generate linear and quadratic patterns, explore changing steps, turn cubes, reverse a power and improve a term-to-term rule.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={step9Deck}/>;
}
