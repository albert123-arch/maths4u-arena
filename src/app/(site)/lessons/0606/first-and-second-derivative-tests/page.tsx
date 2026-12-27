import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {amDerivativeTestsDeck} from "@/lib/public-am-derivative-tests-deck";

export const metadata:Metadata={
  title:amDerivativeTestsDeck.name+" · Additional Mathematics 0606 | Maths4U Arena",
  description:"Identify maxima and minima using gradient sign tables and second derivatives. Test flat turns, exponential products, logarithms and waves.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={amDerivativeTestsDeck}/>;
}
