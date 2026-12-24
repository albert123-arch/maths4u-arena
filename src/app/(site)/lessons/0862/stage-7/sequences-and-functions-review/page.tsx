import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {sequencesFunctionsReviewDeck} from "@/lib/public-s7-sequences-functions-review-deck";

export const metadata:Metadata={
  title:sequencesFunctionsReviewDeck.name+" · Stage 7 Mathematics 0862 | Maths4U Arena",
  description:"Review changing terms, growing frames, position rules and two-way calculations with interactive checks.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={sequencesFunctionsReviewDeck}/>;
}
