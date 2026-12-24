import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {resultsReviewDeck} from "@/lib/public-s7-interpreting-results-review-deck";

export const metadata:Metadata={
  title:resultsReviewDeck.name+" · Stage 7 Mathematics 0862 | Maths4U Arena",
  description:"Review two-way tables, compound bars, pie charts, scatter graphs and averages. Test a claim with evidence from a sample.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={resultsReviewDeck}/>;
}
