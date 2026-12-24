import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {unrollCircle8Deck} from "@/lib/public-s8-the-circumference-of-a-circle-deck";

export const metadata:Metadata={
  title:unrollCircle8Deck.name+" · Stage 8 Mathematics 0862 | Maths4U Arena",
  description:"Roll a circle along a ruler, compare measurements and estimates of π, then trace compound perimeters.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={unrollCircle8Deck}/>;
}
