import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fp2HyperbolicDerivativesDeck} from "@/lib/public-fp2-hyperbolic-derivatives-deck";

export const metadata:Metadata={
  title:fp2HyperbolicDerivativesDeck.name+" · 9231 Further Pure Mathematics 2 | Maths4U Arena",
  description:"Derive six hyperbolic derivatives and combine chain, quotient and product rules to find exact slopes and extrema.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fp2HyperbolicDerivativesDeck}/>;
}
