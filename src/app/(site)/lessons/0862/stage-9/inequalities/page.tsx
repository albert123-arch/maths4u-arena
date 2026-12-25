import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {bounds9Deck} from "@/lib/public-s9-inequalities-deck";

export const metadata:Metadata={
  title:bounds9Deck.name+" · Stage 9 Mathematics 0862 | Maths4U Arena",
  description:"Explain sign reversal with reflection, compare two linear rules and find the common part of number lines for practical constraints.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={bounds9Deck}/>;
}
