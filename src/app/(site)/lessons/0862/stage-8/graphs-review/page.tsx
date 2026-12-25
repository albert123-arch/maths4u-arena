import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {graphReview8Deck} from "@/lib/public-s8-graphs-review-deck";

export const metadata:Metadata={
  title:graphReview8Deck.name+" · Stage 8 Mathematics 0862 | Maths4U Arena",
  description:"Investigate a five-sided frame and connect straight-line rules to graphs, tables, cost comparisons and journeys.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={graphReview8Deck}/>;
}
