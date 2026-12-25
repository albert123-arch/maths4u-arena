import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {probabilityReview8Deck} from "@/lib/public-s8-probability-review-deck";

export const metadata:Metadata={
  title:probabilityReview8Deck.name+" · Stage 8 Mathematics 0862 | Maths4U Arena",
  description:"Review complementary events, ordered outcomes and experiment design with interactive grids, digit cards and measured frequencies.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={probabilityReview8Deck}/>;
}
