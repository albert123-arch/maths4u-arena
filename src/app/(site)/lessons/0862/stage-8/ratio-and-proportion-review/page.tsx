import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {ratioReview8Deck} from "@/lib/public-s8-ratio-and-proportion-review-deck";

export const metadata:Metadata={
  title:ratioReview8Deck.name+" · Stage 8 Mathematics 0862 | Maths4U Arena",
  description:"Review ratios, sharing and direct proportion. Design similar signs, test whole-number splits and compare proportions exactly.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={ratioReview8Deck}/>;
}
