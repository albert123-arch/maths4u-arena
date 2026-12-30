import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fp1RationalIntroductionDeck} from "@/lib/public-fp1-rational-functions-introduction-deck";

export const metadata:Metadata={
  title:fp1RationalIntroductionDeck.name+" · 9231 Further Pure Mathematics 1 | Maths4U Arena",
  description:"Explore the real domain, valid intercepts, removable holes and vertical asymptotes of rational functions with five interactive graphs.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fp1RationalIntroductionDeck}/>;
}
