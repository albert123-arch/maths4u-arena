import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {sectionTwo9Deck} from "@/lib/public-s9-section-2-review-deck";

export const metadata:Metadata={
  title:sectionTwo9Deck.name+" · Stage 9 Mathematics 0862 | Maths4U Arena",
  description:"Revisit precision, grouped data, scaling, construction, algebra and chance with exact and estimated answers in a mixed Stage 9 review.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={sectionTwo9Deck}/>;
}
