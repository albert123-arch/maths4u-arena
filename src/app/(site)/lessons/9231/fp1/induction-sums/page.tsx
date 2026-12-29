import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fp1InductionSumsDeck} from "@/lib/public-fp1-induction-sums-deck";

export const metadata:Metadata={
  title:fp1InductionSumsDeck.name+" · 9231 Further Pure Mathematics 1 | Maths4U Arena",
  description:"Build summation proofs from a fixed lower limit, one extra term and a target, using products, factorials and fractions.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fp1InductionSumsDeck}/>;
}
