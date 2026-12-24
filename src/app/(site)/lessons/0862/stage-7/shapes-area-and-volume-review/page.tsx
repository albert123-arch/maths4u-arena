import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {measureReviewDeck} from "@/lib/public-s7-shapes-area-and-volume-review-deck";

export const metadata:Metadata={
  title:measureReviewDeck.name+" · Stage 7 Mathematics 0862 | Maths4U Arena",
  description:"Review metric land and area units, justify the triangle rule, and decide whether to measure faces or count layers.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={measureReviewDeck}/>;
}
