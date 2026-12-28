import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {p3TrigLogIntegralsDeck} from "@/lib/public-p3-trig-log-integrals-deck";

export const metadata:Metadata={
  title:p3TrigLogIntegralsDeck.name+" · 9709 Pure Mathematics 3 | Maths4U Arena",
  description:"Reduce squares and products, match a denominator to its derivative and evaluate exact bounds on a continuous branch.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={p3TrigLogIntegralsDeck}/>;
}
