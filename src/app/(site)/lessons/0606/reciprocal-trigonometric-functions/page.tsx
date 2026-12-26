import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {amReciprocalTrigDeck} from "@/lib/public-am-reciprocal-trig-deck";

export const metadata:Metadata={
  title:amReciprocalTrigDeck.name+" · Additional Mathematics 0606 | Maths4U Arena",
  description:"Use secant, cosecant and cotangent with tangent lines, a calculator and an interactive radian dial. Recover directions in degrees and radians.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={amReciprocalTrigDeck}/>;
}
