import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {scatterReviewDeck} from "@/lib/public-scatter-review-deck";

export const metadata:Metadata={
  title:scatterReviewDeck.name+" · IGCSE Mathematics 0580 | Maths4U Arena",
  description:"Investigate an unusual boat launch, challenge an ice prediction and complete paired observations under timed conditions.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={scatterReviewDeck}/>;
}
