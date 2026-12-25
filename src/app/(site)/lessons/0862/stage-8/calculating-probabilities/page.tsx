import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {calculateProbabilities8Deck} from "@/lib/public-s8-calculating-probabilities-deck";

export const metadata:Metadata={
  title:calculateProbabilities8Deck.name+" · Stage 8 Mathematics 0862 | Maths4U Arena",
  description:"Mark complements, compare equally likely pairs and organise fair coin paths and digit draws in an interactive Stage 8 probability lesson.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={calculateProbabilities8Deck}/>;
}
