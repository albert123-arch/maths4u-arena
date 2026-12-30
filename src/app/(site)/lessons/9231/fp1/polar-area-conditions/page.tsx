import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fp1PolarConditionsDeck} from "@/lib/public-fp1-polar-area-conditions-deck";

export const metadata:Metadata={
  title:fp1PolarConditionsDeck.name+" · 9231 Further Pure Mathematics 1 | Maths4U Arena",
  description:"Find an angle or scale from a polar area. Use integration by parts, substitution and partial fractions to obtain and test exact results.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fp1PolarConditionsDeck}/>;
}
