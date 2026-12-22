import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {rationalExpressionsDeck} from "@/lib/public-rational-expressions-deck";

export const metadata:Metadata={
  title:rationalExpressionsDeck.name+" · IGCSE Mathematics 0580 | Maths4U Arena",
  description:"Cancel whole factors, keep excluded values and practise all four operations with algebraic fractions.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={rationalExpressionsDeck}/>;
}
