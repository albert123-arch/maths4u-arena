import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {p1BinomialParametersDeck} from "@/lib/public-p1-binomial-parameters-deck";

export const metadata:Metadata={
  title:p1BinomialParametersDeck.name+" · 9709 Pure Mathematics 1 | Maths4U Arena",
  description:"Rebuild binomial coefficients from algebraic conditions, test positive integer powers and retain all valid parameter pairs.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={p1BinomialParametersDeck}/>;
}
