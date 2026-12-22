import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {managingReviewDeck} from "@/lib/public-managing-money-review-deck";

export const metadata:Metadata={
  title:managingReviewDeck.name+" · IGCSE Mathematics 0580 | Maths4U Arena",
  description:"Check pay, interest, payment plans and sale prices in original problems, with model investigations and worked solutions.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={managingReviewDeck}/>;
}
