import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fractionStrategies8Deck} from "@/lib/public-s8-making-fraction-calculations-easier-deck";

export const metadata:Metadata={
  title:fractionStrategies8Deck.name+" · Stage 8 Mathematics 0862 | Maths4U Arena",
  description:"Choose efficient methods, collect common factors, explain brackets and explore a fraction path.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fractionStrategies8Deck}/>;
}
