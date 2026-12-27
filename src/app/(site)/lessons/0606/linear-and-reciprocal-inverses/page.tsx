import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {amInverseRulesDeck} from "@/lib/public-am-inverse-rules-deck";

export const metadata:Metadata={
  title:amInverseRulesDeck.name+" · Additional Mathematics 0606 | Maths4U Arena",
  description:"Reverse linear operations, rearrange reciprocal rules, exchange excluded values and check both compositions.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={amInverseRulesDeck}/>;
}
