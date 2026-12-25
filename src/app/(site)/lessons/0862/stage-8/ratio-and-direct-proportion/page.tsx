import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {ratioDirect8Deck} from "@/lib/public-s8-ratio-and-direct-proportion-deck";

export const metadata:Metadata={
  title:ratioDirect8Deck.name+" · Stage 8 Mathematics 0862 | Maths4U Arena",
  description:"Match ratios to fractions, scale rectangles and mixtures, and compare exact proportions with interactive bars.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={ratioDirect8Deck}/>;
}
