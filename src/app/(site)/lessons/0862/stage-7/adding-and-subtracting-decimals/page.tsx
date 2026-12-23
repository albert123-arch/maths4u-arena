import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {decimalSumsDeck} from "@/lib/public-s7-decimal-sums-deck";

export const metadata:Metadata={
  title:decimalSumsDeck.name+" · Stage 7 Mathematics 0862 | Maths4U Arena",
  description:"Estimate and solve decimal sums and differences using columns, compensation, bar models and signed moves through zero.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={decimalSumsDeck}/>;
}
