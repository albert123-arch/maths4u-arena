import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {distanceReview8Deck} from "@/lib/public-s8-distance-area-and-volume-review-deck";

export const metadata:Metadata={
  title:distanceReview8Deck.name+" · Stage 8 Mathematics 0862 | Maths4U Arena",
  description:"Plan a travelling exhibition using road signs, display panels, cross-sections and nets to review distance, area and volume.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={distanceReview8Deck}/>;
}
