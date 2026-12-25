import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {sectionOne9Deck} from "@/lib/public-s9-section-1-review-deck";

export const metadata:Metadata={
  title:sectionOne9Deck.name+" · Stage 9 Mathematics 0862 | Maths4U Arena",
  description:"Review Stage 9 Chapters 1 to 10 through original investigations of number, algebra, measurement, evidence and probability.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={sectionOne9Deck}/>;
}
