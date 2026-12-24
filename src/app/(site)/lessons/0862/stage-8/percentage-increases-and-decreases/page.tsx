import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {percentChanges8Deck} from "@/lib/public-s8-percentage-increases-and-decreases-deck";

export const metadata:Metadata={
  title:percentChanges8Deck.name+" · Stage 8 Mathematics 0862 | Maths4U Arena",
  description:"Choose the starting amount, measure absolute and percentage changes, and compare discounts and charges.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={percentChanges8Deck}/>;
}
