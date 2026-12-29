import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {m1VariableAccelerationDeck} from "@/lib/public-m1-variable-acceleration-deck";

export const metadata:Metadata={
  title:m1VariableAccelerationDeck.name+" · 9709 Mechanics | Maths4U Arena",
  description:"Trace tangents, integrate acceleration, test initial conditions and measure distance across reversals in five interactive experiments.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={m1VariableAccelerationDeck}/>;
}
