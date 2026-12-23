import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {collectingReviewDeck} from "@/lib/public-s7-collecting-review-deck";

export const metadata:Metadata={
  title:collectingReviewDeck.name+" · Stage 7 Mathematics 0862 | Maths4U Arena",
  description:"Defend a data collection plan and use evidence from sports trials and a gym survey to improve it.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={collectingReviewDeck}/>;
}
