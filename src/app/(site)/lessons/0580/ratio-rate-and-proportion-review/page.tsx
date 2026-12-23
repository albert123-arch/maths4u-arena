import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {ratioReviewDeck} from "@/lib/public-ratio-rate-and-proportion-review-deck";

export const metadata:Metadata={
  title:ratioReviewDeck.name+" · IGCSE Mathematics 0580 | Maths4U Arena",
  description:"Connect sharing, practical rates and map scales with variation and linked speed graphs in an original 0580 review.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={ratioReviewDeck}/>;
}
