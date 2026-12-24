import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fractionReview8Deck} from "@/lib/public-s8-fractions-review-deck";

export const metadata:Metadata={
  title:fractionReview8Deck.name+" · Stage 8 Mathematics 0862 | Maths4U Arena",
  description:"Check recurring decimals, signed comparisons and fraction calculations, then improve a ribbon cutting plan.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fractionReview8Deck}/>;
}
