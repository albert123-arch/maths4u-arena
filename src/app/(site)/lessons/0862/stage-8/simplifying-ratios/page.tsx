import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {simplifyRatios8Deck} from "@/lib/public-s8-simplifying-ratios-deck";

export const metadata:Metadata={
  title:simplifyRatios8Deck.name+" · Stage 8 Mathematics 0862 | Maths4U Arena",
  description:"Simplify ratios of two or three quantities, compare mixed units and decimal amounts, and stack similar rectangles.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={simplifyRatios8Deck}/>;
}
