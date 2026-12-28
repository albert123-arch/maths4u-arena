import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {p3ExponentialEquationsDeck} from "@/lib/public-p3-exponential-equations-deck";

export const metadata:Metadata={
  title:p3ExponentialEquationsDeck.name+" · 9709 Pure Mathematics 3 | Maths4U Arena",
  description:"Match exponents, solve by taking logarithms and check strict and inclusive integer thresholds in growth and decay.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={p3ExponentialEquationsDeck}/>;
}
