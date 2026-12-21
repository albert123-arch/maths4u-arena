import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fractionsReviewDeck} from "@/lib/public-fractions-review-deck";

export const metadata:Metadata={
  title:fractionsReviewDeck.name+" · IGCSE Mathematics 0580 | Maths4U Arena",
  description:"Review fractions, percentages, calculator checks, estimation and standard form through original mixed questions.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fractionsReviewDeck}/>;
}
