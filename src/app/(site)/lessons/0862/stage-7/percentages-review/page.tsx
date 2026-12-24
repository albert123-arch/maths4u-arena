import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {percentagesReviewDeck} from "@/lib/public-s7-percentages-review-deck";

export const metadata:Metadata={
  title:percentagesReviewDeck.name+" · Stage 7 Mathematics 0862 | Maths4U Arena",
  description:"Test percentage reasoning with original problems about equal shares, reference quantities, overlapping groups and changes.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={percentagesReviewDeck}/>;
}
