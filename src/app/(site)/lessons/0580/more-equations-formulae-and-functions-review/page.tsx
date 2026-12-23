import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {mappingReviewDeck} from "@/lib/public-more-equations-formulae-and-functions-review-deck";

export const metadata:Metadata={
  title:mappingReviewDeck.name+" · IGCSE Mathematics 0580 | Maths4U Arena",
  description:"Review equations, changing the subject, functions and restrictions with original examples, timed problems and a final check.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={mappingReviewDeck}/>;
}
