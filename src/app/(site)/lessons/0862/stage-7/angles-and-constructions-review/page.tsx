import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {anglesReviewDeck} from "@/lib/public-s7-angles-review-deck";

export const metadata:Metadata={
  title:anglesReviewDeck.name+" · Stage 7 Mathematics 0862 | Maths4U Arena",
  description:"Check angles, draw a sign and test how turning one transversal changes a triangle.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={anglesReviewDeck}/>;
}
