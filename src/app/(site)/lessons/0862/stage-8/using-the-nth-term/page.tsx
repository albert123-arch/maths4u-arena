import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {nthRules8Deck} from "@/lib/public-s8-using-the-nth-term-deck";

export const metadata:Metadata={
  title:nthRules8Deck.name+" · Stage 8 Mathematics 0862 | Maths4U Arena",
  description:"Use signed and fractional linear rules, check whether targets appear, and discover the sequence of shared terms.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={nthRules8Deck}/>;
}
