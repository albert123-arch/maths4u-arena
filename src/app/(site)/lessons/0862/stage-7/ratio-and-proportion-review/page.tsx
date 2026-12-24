import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {ratioReviewDeck} from "@/lib/public-s7-ratio-and-proportion-review-deck";

export const metadata:Metadata={
  title:ratioReviewDeck.name+" · Stage 7 Mathematics 0862 | Maths4U Arena",
  description:"Test ratio comparisons, the difference between a total and a gap, whole-object restrictions and unit rates.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={ratioReviewDeck}/>;
}
