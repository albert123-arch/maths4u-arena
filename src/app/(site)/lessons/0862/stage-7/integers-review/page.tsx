import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {integersReviewDeck} from "@/lib/public-s7-integers-review-deck";

export const metadata:Metadata={
  title:integersReviewDeck.name+" · Stage 7 Mathematics 0862 | Maths4U Arena",
  description:"Review all six Stage 7 integer objectives in one hour of original mixed problems, with an interactive model and a worked check for each.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={integersReviewDeck}/>;
}
