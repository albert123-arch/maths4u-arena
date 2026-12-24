import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {mixedDifferencesDeck} from "@/lib/public-s8-subtracting-mixed-numbers-deck";

export const metadata:Metadata={
  title:mixedDifferencesDeck.name+" · Stage 8 Mathematics 0862 | Maths4U Arena",
  description:"Estimate a difference, regroup one whole on a fraction strip and check the result with a missing length or pyramid.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={mixedDifferencesDeck}/>;
}
