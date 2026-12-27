import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {amMixedIntegralsDeck} from "@/lib/public-am-mixed-integrals-deck";

export const metadata:Metadata={
  title:amMixedIntegralsDeck.name+" · Additional Mathematics 0606 | Maths4U Arena",
  description:"Combine different integration rules, check a complete derivative on its common domain, explore arbitrary constants and fit an exact point.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={amMixedIntegralsDeck}/>;
}
