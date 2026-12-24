import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {sequenceReview8Deck} from "@/lib/public-s8-sequences-and-functions-review-deck";

export const metadata:Metadata={
  title:sequenceReview8Deck.name+" · Stage 8 Mathematics 0862 | Maths4U Arena",
  description:"Review steps, patterns, direct rules and inverse functions. Use two price tables to make a budget decision.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={sequenceReview8Deck}/>;
}
