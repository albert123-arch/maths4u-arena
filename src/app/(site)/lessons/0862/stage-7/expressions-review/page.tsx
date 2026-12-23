import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {expressionsReviewDeck} from "@/lib/public-s7-expressions-review-deck";

export const metadata:Metadata={
  title:expressionsReviewDeck.name+" · Stage 7 Mathematics 0862 | Maths4U Arena",
  description:"Review algebra in context, check the order of operations, expand and collect terms, solve equations and interpret an open ray.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={expressionsReviewDeck}/>;
}
