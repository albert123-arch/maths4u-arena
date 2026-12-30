import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fp2ParametricDerivativesDeck} from "@/lib/public-fp2-parametric-differentiation-deck";

export const metadata:Metadata={
  title:fp2ParametricDerivativesDeck.name+" · 9231 Further Pure Mathematics 2 | Maths4U Arena",
  description:"Convert parametric rates into first and second derivatives, locate stationary points and resolve zero rates by elimination.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fp2ParametricDerivativesDeck}/>;
}
