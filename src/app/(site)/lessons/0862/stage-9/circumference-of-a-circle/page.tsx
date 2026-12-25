import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {circumference9Deck} from "@/lib/public-s9-circumference-of-a-circle-deck";

export const metadata:Metadata={
  title:circumference9Deck.name+" · Stage 9 Mathematics 0862 | Maths4U Arena",
  description:"Use and reverse the circumference formula, trace mixed boundaries and compare circular lanes.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={circumference9Deck}/>;
}
