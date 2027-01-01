import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {s2HypothesesDeck as deck} from "@/lib/public-s2-hypotheses-and-significance-deck";

export const metadata:Metadata={
  title:deck.name+" · 9709 Probability & Statistics 2 | Maths4U Arena",
  description:"Match claims to parameters, choose tail directions, then interpret significance levels and evidence in context.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={deck}/>;
}
