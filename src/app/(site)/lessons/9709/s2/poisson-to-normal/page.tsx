import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {s2CountCorrectionDeck as deck} from "@/lib/public-s2-poisson-to-normal-deck";

export const metadata:Metadata={
  title:deck.name+" · 9709 Probability & Statistics 2 | Maths4U Arena",
  description:"Fit a normal curve to Poisson bars, set continuity corrections for tails and intervals and compare possible alert thresholds.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={deck}/>;
}
