import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {amTrigIdentitiesDeck} from "@/lib/public-am-trig-identities-deck";

export const metadata:Metadata={
  title:amTrigIdentitiesDeck.name+" · Additional Mathematics 0606 | Maths4U Arena",
  description:"Use the three Pythagorean identities to find exact values, simplify expressions and solve equations while keeping the original restrictions.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={amTrigIdentitiesDeck}/>;
}
