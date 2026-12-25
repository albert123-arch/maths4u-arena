import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {sectionThree9Deck} from "@/lib/public-s9-section-3-review-deck";

export const metadata:Metadata={
  title:sectionThree9Deck.name+" · Stage 9 Mathematics 0862 | Maths4U Arena",
  description:"Review square patterns, price changes, enlargement, straight lines, roots, bearings and rates with interactive checks.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={sectionThree9Deck}/>;
}
