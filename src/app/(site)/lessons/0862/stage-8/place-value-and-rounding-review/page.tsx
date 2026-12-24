import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {scalesReviewDeck} from "@/lib/public-s8-place-value-and-rounding-review-deck";

export const metadata:Metadata={
  title:scalesReviewDeck.name+" · Stage 8 Mathematics 0862 | Maths4U Arena",
  description:"Review scale changes, accuracy and estimates through a label design investigation and a set of evidence challenges.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={scalesReviewDeck}/>;
}
