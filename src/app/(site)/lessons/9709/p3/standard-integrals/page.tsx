import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {p3StandardIntegralsDeck} from "@/lib/public-p3-standard-integrals-deck";

export const metadata:Metadata={
  title:p3StandardIntegralsDeck.name+" · 9709 Pure Mathematics 3 | Maths4U Arena",
  description:"Use reverse differentiation for linear arguments, reciprocal forms and trigonometric integrals. Test signed areas against changes in a primitive.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={p3StandardIntegralsDeck}/>;
}
