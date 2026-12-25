import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {experimentalProb8Deck} from "@/lib/public-s8-experimental-and-theoretical-probabilities-deck";

export const metadata:Metadata={
  title:experimentalProb8Deck.name+" · Stage 8 Mathematics 0862 | Maths4U Arena",
  description:"Plan chance experiments, pool comparable results and test how sample size affects a running probability in a repeatable Stage 8 simulation.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={experimentalProb8Deck}/>;
}
