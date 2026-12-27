import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {amLogIntegralsDeck} from "@/lib/public-am-log-integrals-deck";

export const metadata:Metadata={
  title:amLogIntegralsDeck.name+" · Additional Mathematics 0606 | Maths4U Arena",
  description:"Recover logarithmic antiderivatives on each valid interval, undo the inner multiplier and compare exact changes without crossing a zero denominator.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={amLogIntegralsDeck}/>;
}
