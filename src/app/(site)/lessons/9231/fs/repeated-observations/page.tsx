import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fsPgfCopiesDeck} from "@/lib/public-fs-repeated-observations-deck";

export const metadata:Metadata={
  title:fsPgfCopiesDeck.name+" · 9231 Further Probability and Statistics | Maths4U Arena",
  description:"Trace the smallest attainable sums, count arrangements for repeated waits and reconstruct one draw from two coefficients.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fsPgfCopiesDeck}/>;
}
