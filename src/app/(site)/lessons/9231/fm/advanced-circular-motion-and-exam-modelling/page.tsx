import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fmOrbitReviewDeck} from "@/lib/public-fm-advanced-circular-motion-and-exam-modelling-deck";

export const metadata:Metadata={
  title:fmOrbitReviewDeck.name+" · 9231 Further Mechanics | Maths4U Arena",
  description:"Infer missing data, choose the correct radius and test a loop after an impact.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fmOrbitReviewDeck}/>;
}
