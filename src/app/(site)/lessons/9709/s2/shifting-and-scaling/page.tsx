import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {s2ShiftScaleDeck as deck} from "@/lib/public-s2-shifting-and-scaling-deck";

export const metadata:Metadata={
  title:deck.name+" · 9709 Probability & Statistics 2 | Maths4U Arena",
  description:"Explore how a change of scale alters expectation, variance and standard deviation. Reverse a calibration and design a new score.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={deck}/>;
}
