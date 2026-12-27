import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {amDefiniteIntegralsDeck} from "@/lib/public-am-definite-integrals-deck";

export const metadata:Metadata={
  title:amDefiniteIntegralsDeck.name+" · Additional Mathematics 0606 | Maths4U Arena",
  description:"Refine rectangular estimates and evaluate exact definite integrals. Reverse and split an interval, compare signed areas and test for discontinuities.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={amDefiniteIntegralsDeck}/>;
}
