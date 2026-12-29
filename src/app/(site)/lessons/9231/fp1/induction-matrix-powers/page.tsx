import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fp1InductionMatricesDeck} from "@/lib/public-fp1-induction-matrix-powers-deck";

export const metadata:Metadata={
  title:fp1InductionMatricesDeck.name+" · 9231 Further Pure Mathematics 1 | Maths4U Arena",
  description:"Multiply small matrix powers row by column, conjecture each entry and check when changing the order changes the product.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fp1InductionMatricesDeck}/>;
}
