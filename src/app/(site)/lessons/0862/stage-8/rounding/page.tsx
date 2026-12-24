import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {significantRoundingDeck} from "@/lib/public-s8-rounding-deck";

export const metadata:Metadata={
  title:significantRoundingDeck.name+" · Stage 8 Mathematics 0862 | Maths4U Arena",
  description:"Explore significant figures with digit cards, compare accuracy in measurements and check products and quotients by estimation.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={significantRoundingDeck}/>;
}
