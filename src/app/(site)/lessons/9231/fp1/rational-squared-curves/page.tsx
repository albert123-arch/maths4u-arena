import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fp1RationalSquaredDeck} from "@/lib/public-fp1-rational-squared-curves-deck";

export const metadata:Metadata={
  title:fp1RationalSquaredDeck.name+" · 9231 Further Pure Mathematics 1 | Maths4U Arena",
  description:"Build both branches of a squared relation, test the real domain and distinguish included zeros, limiting heights and missing points.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fp1RationalSquaredDeck}/>;
}
