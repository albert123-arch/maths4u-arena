import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {percentReview8Deck} from "@/lib/public-s8-percentages-review-deck";

export const metadata:Metadata={
  title:percentReview8Deck.name+" · Stage 8 Mathematics 0862 | Maths4U Arena",
  description:"Review percentage changes and multipliers, devise competing offers and compare forecasts with observed data.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={percentReview8Deck}/>;
}
