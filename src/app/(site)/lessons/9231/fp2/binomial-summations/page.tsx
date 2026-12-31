import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fp2BinomialSumsDeck} from "@/lib/public-fp2-binomial-summations-deck";

export const metadata:Metadata={
  title:fp2BinomialSumsDeck.name+" · 9231 Further Pure Mathematics 2 | Maths4U Arena",
  description:"Trace binomial vectors, recover signed half-angle factors and derive sums with alternating signs, parity filters or index weights.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fp2BinomialSumsDeck}/>;
}
