import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {patternsReviewDeck} from "@/lib/public-sequences-and-sets-review-deck";

export const metadata:Metadata={
  title:patternsReviewDeck.name+" · IGCSE Mathematics 0580 | Maths4U Arena",
  description:"Review growing patterns, exact numbers and Venn diagrams through original mixed and exam-style questions with dynamic models.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={patternsReviewDeck}/>;
}
