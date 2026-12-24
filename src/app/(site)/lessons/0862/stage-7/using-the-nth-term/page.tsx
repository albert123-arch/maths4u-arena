import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {usingNthTermDeck} from "@/lib/public-s7-using-the-nth-term-deck";

export const metadata:Metadata={
  title:usingNthTermDeck.name+" · Stage 7 Mathematics 0862 | Maths4U Arena",
  description:"Match times tables and shifted lists to rules, distinguish two meanings of double and test possible term positions.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={usingNthTermDeck}/>;
}
