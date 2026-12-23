import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {placeRoundingReviewDeck} from "@/lib/public-s7-place-rounding-review-deck";

export const metadata:Metadata={
  title:placeRoundingReviewDeck.name+" · Stage 7 Mathematics 0862 | Maths4U Arena",
  description:"Review place value, positive powers of ten and reporting measurements with the right precision.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={placeRoundingReviewDeck}/>;
}
