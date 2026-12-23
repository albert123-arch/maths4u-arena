import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {shapesSymmetryReviewDeck} from "@/lib/public-s7-shapes-symmetry-review-deck";

export const metadata:Metadata={
  title:shapesSymmetryReviewDeck.name+" · Stage 7 Mathematics 0862 | Maths4U Arena",
  description:"Design a museum exhibit with a symmetric badge, congruent brackets and cube arrangements that share the same three views.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={shapesSymmetryReviewDeck}/>;
}
