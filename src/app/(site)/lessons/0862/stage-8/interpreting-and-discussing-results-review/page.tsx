import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {resultsReview8Deck} from "@/lib/public-s8-interpreting-and-discussing-results-review-deck";

export const metadata:Metadata={
  title:resultsReview8Deck.name+" · Stage 8 Mathematics 0862 | Maths4U Arena",
  description:"Audit a museum report with class boundaries, stem-and-leaf diagrams, pie charts, summary statistics and predictions.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={resultsReview8Deck}/>;
}
