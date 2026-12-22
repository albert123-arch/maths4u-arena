import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {shapesReviewDeck} from "@/lib/public-pythagoras-and-similarity-review-deck";

export const metadata:Metadata={
  title:shapesReviewDeck.name+" · IGCSE Mathematics 0580 | Maths4U Arena",
  description:"Review Pythagoras, similarity and congruence with interactive figures, a rotating cuboid, original exam-style questions and worked solutions.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={shapesReviewDeck}/>;
}
