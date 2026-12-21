import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {algebraReviewDeck} from "@/lib/public-algebra-review-deck";

export const metadata:Metadata={
  title:algebraReviewDeck.name+" · IGCSE Mathematics 0580 | Maths4U Arena",
  description:"Review algebra in context with a complete set of original challenges, interactive models and a 60-minute route.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={algebraReviewDeck}/>;
}
