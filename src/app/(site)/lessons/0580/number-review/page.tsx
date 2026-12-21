import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {reviewDeck} from "@/lib/public-review-deck";

export const metadata:Metadata={
  title:reviewDeck.name+" · IGCSE Mathematics 0580 | Maths4U Arena",
  description:"Choose a strategy for mixed number problems and check your reasoning with diagrams, exact arithmetic and estimates.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={reviewDeck}/>;
}
