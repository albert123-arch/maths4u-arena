import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {s2RareEventsDeck as deck} from "@/lib/public-s2-binomial-to-poisson-deck";

export const metadata:Metadata={
  title:deck.name+" · 9709 Probability & Statistics 2 | Maths4U Arena",
  description:"Check the rare-event conditions, compare exact binomial probabilities with Poisson estimates and turn frequent successes into rare failures.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={deck}/>;
}
