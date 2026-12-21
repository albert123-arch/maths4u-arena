import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {equationsReviewDeck} from "@/lib/public-equations-review-deck";

export const metadata:Metadata={
  title:equationsReviewDeck.name+" · IGCSE Mathematics 0580 | Maths4U Arena",
  description:"Review expansion, factorisation, equations, recurring decimals and changing the subject through original problems.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={equationsReviewDeck}/>;
}
