import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {digitRulesDeck} from "@/lib/public-s7-digit-rules-deck";

export const metadata:Metadata={
  title:digitRulesDeck.name+" · Stage 7 Mathematics 0862 | Maths4U Arena",
  description:"Change one digit, check which tests still work and build counterexamples to faulty divisibility rules in this 60-minute lesson.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={digitRulesDeck}/>;
}
