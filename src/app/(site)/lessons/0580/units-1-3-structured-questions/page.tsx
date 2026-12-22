import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {structuredReviewDeck} from "@/lib/public-units-structured-deck";

export const metadata:Metadata={
  title:structuredReviewDeck.name+" · IGCSE Mathematics 0580 | Maths4U Arena",
  description:"Connect areas and equations, compare sampling rules, rotate a prism and interpret sets and sectors in a structured 60-minute review.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={structuredReviewDeck}/>;
}
