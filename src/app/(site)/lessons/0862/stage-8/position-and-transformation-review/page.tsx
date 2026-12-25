import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {positionReview8Deck} from "@/lib/public-s8-position-and-transformation-review-deck";

export const metadata:Metadata={
  title:positionReview8Deck.name+" · Stage 8 Mathematics 0862 | Maths4U Arena",
  description:"Check bearings and midpoint coordinates, locate centres and distinguish transformations using labelled pairs and interactive constructions.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={positionReview8Deck}/>;
}
