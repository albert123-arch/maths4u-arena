import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {statisticsReviewDeck} from "@/lib/public-statistics-review-deck";

export const metadata:Metadata={
  title:statisticsReviewDeck.name+" · IGCSE Mathematics 0580 | Maths4U Arena",
  description:"Investigate survey evidence, recover frequencies and compare displays in a 60-minute review of collecting, organising and displaying data.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={statisticsReviewDeck}/>;
}
