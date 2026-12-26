import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {amTargetCoefficientsDeck} from "@/lib/public-am-target-coefficients-deck";

export const metadata:Metadata={
  title:amTargetCoefficientsDeck.name+" · Additional Mathematics 0606 | Maths4U Arena",
  description:"Match a power to a term, track signs and collect two contributions to a coefficient without expanding every bracket.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={amTargetCoefficientsDeck}/>;
}
