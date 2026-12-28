import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {p1PowerIntegralsDeck} from "@/lib/public-p1-power-integrals-deck";

export const metadata:Metadata={
  title:p1PowerIntegralsDeck.name+" · 9709 Pure Mathematics 1 | Maths4U Arena",
  description:"Reverse differentiation for rational powers, evaluate integrals with directed bounds and test improper endpoints with finite cutoffs.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={p1PowerIntegralsDeck}/>;
}
