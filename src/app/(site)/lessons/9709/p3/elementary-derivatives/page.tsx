import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {p3ElementaryDerivativesDeck} from "@/lib/public-p3-elementary-derivatives-deck";

export const metadata:Metadata={
  title:p3ElementaryDerivativesDeck.name+" · 9709 Pure Mathematics 3 | Maths4U Arena",
  description:"Investigate tangent slopes, differentiate exponentials, logarithms, trigonometric functions and inverse tangent, and check inner rates and domains.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={p3ElementaryDerivativesDeck}/>;
}
