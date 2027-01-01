import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {s2UnbiasedDeck as deck} from "@/lib/public-s2-unbiased-estimates-deck";

export const metadata:Metadata={
  title:deck.name+" · 9709 Probability & Statistics 2 | Maths4U Arena",
  description:"Compare raw and summarised data, decode observations and investigate why the unbiased estimate of variance uses n minus one.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={deck}/>;
}
