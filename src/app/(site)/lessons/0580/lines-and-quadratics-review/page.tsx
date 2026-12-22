import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {graphsReviewDeck} from "@/lib/public-lines-and-quadratics-review-deck";

export const metadata:Metadata={
  title:graphsReviewDeck.name+" · IGCSE Mathematics 0580 | Maths4U Arena",
  description:"Consolidate straight lines and quadratic algebra with mixed investigations, original exam-style questions and supported exit checks.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={graphsReviewDeck}/>;
}
