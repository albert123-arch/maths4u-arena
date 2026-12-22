import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {measurementReviewDeck} from "@/lib/public-understanding-measurement-review-deck";

export const metadata:Metadata={
  title:measurementReviewDeck.name+" · IGCSE Mathematics 0580 | Maths4U Arena",
  description:"Review measurement with unit changes, rotating layers, time intervals, conversion graphs, currency and limits of accuracy.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={measurementReviewDeck}/>;
}
