import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {s2NormalMixDeck as deck} from "@/lib/public-s2-combining-normal-variables-deck";

export const metadata:Metadata={
  title:deck.name+" · 9709 Probability & Statistics 2 | Maths4U Arena",
  description:"Construct a normal model for a combined score, compare independent readings and recover limits from tail probabilities.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={deck}/>;
}
