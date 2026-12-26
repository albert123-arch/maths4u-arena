import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {amArithmeticSumsDeck} from "@/lib/public-am-arithmetic-sums-deck";

export const metadata:Metadata={
  title:amArithmeticSumsDeck.name+" · Additional Mathematics 0606 | Maths4U Arena",
  description:"Pair terms, choose a sum formula and use a known term and a total to reconstruct an arithmetic progression.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={amArithmeticSumsDeck}/>;
}
