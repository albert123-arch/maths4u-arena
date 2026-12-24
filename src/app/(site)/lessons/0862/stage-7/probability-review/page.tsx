import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {probabilityReviewDeck} from "@/lib/public-s7-probability-review-deck";

export const metadata:Metadata={
  title:probabilityReviewDeck.name+" · Stage 7 Mathematics 0862 | Maths4U Arena",
  description:"Review likelihood, overlapping events and experimental evidence with a cumulative run of 500 spins.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={probabilityReviewDeck}/>;
}
