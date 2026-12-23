import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fractionsReviewDeck} from "@/lib/public-s7-fractions-review-deck";

export const metadata:Metadata={
  title:fractionsReviewDeck.name+" · Stage 7 Mathematics 0862 | Maths4U Arena",
  description:"Compare close results, estimate sums, model products and division, and explain why a shortcut works.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fractionsReviewDeck}/>;
}
