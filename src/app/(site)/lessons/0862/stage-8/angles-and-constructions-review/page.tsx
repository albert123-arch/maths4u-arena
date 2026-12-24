import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {angleReview8Deck} from "@/lib/public-s8-angles-and-constructions-review-deck";

export const metadata:Metadata={
  title:angleReview8Deck.name+" · Stage 8 Mathematics 0862 | Maths4U Arena",
  description:"Follow two transversals, justify exterior angles and compare two compass constructions in a Stage 8 chapter review.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={angleReview8Deck}/>;
}
