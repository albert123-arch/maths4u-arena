import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {positionReviewDeck} from "@/lib/public-s7-position-and-transformation-review-deck";

export const metadata:Metadata={
  title:positionReviewDeck.name+" · Stage 7 Mathematics 0862 | Maths4U Arena",
  description:"Check a scale, reason from a coordinate pair and distinguish a slide, a reflection, a turn and an enlargement.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={positionReviewDeck}/>;
}
