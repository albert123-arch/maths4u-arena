import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {sequenceSteps8Deck} from "@/lib/public-s8-generating-sequences-deck";

export const metadata:Metadata={
  title:sequenceSteps8Deck.name+" · Stage 8 Mathematics 0862 | Maths4U Arena",
  description:"Grow square and triangle patterns, extend fractional and decimal sequences and reverse two-step rules.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={sequenceSteps8Deck}/>;
}
