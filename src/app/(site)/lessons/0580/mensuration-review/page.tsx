import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {mensurationReviewDeck} from "@/lib/public-mensuration-review-deck";

export const metadata:Metadata={
  title:mensurationReviewDeck.name+" · IGCSE Mathematics 0580 | Maths4U Arena",
  description:"Review perimeter, area, nets and solid measures with original problems, exact results and rotatable models.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={mensurationReviewDeck}/>;
}
