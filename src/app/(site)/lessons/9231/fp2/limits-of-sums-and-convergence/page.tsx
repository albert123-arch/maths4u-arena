import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fp2LimitsOfSumsDeck} from "@/lib/public-fp2-limits-of-sums-and-convergence-deck";

export const metadata:Metadata={
  title:fp2LimitsOfSumsDeck.name+" · 9231 Further Pure Mathematics 2 | Maths4U Arena",
  description:"Convert shrinking rectangles to definite integrals. Prove convergence or divergence using bounds and control the error of a truncated series.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fp2LimitsOfSumsDeck}/>;
}
