import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fp1InductionDerivativesDeck} from "@/lib/public-fp1-induction-derivatives-deck";

export const metadata:Metadata={
  title:fp1InductionDerivativesDeck.name+" · 9231 Further Pure Mathematics 1 | Maths4U Arena",
  description:"Conjecture and prove higher derivatives using chain factors, factorials, a trigonometric cycle, the product rule and a two-step argument.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fp1InductionDerivativesDeck}/>;
}
