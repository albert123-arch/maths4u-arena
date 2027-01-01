import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {s2CentralLimitDeck as deck} from "@/lib/public-s2-central-limit-theorem-deck";

export const metadata:Metadata={
  title:deck.name+" · 9709 Probability & Statistics 2 | Maths4U Arena",
  description:"Investigate how sample means approach a normal shape. Simulate skewed populations, compare means with totals and check approximation limits.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={deck}/>;
}
