import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {graphsReviewDeck} from "@/lib/public-s7-graphs-review-deck";

export const metadata:Metadata={
  title:graphsReviewDeck.name+" · Stage 7 Mathematics 0862 | Maths4U Arena",
  description:"Review signed coordinates, sketch and compare linear graphs, and explain changes in speed, temperature and water depth.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={graphsReviewDeck}/>;
}
