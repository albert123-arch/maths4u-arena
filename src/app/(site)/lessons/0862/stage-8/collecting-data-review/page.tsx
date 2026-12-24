import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {sampleReviewDeck} from "@/lib/public-s8-collecting-data-review-deck";

export const metadata:Metadata={
  title:sampleReviewDeck.name+" · Stage 8 Mathematics 0862 | Maths4U Arena",
  description:"Plan a paired basketball trial, test a prediction and see how changing the players can reverse a comparison.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={sampleReviewDeck}/>;
}
