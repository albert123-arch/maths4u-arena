import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {decimalsReviewDeck} from "@/lib/public-s7-decimals-review-deck";

export const metadata:Metadata={
  title:decimalsReviewDeck.name+" · Stage 7 Mathematics 0862 | Maths4U Arena",
  description:"Review mixed decimal comparisons, signed operations, whole-number multipliers and divisors, then justify a calculation method.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={decimalsReviewDeck}/>;
}
