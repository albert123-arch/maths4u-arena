import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {amTrigIntegralsDeck} from "@/lib/public-am-trig-integrals-deck";

export const metadata:Metadata={
  title:amTrigIntegralsDeck.name+" · Additional Mathematics 0606 | Maths4U Arena",
  description:"Explore radian integrals of sine, cosine and secant squared. Match wave coefficients, locate breaks and find exact heights on a given branch.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={amTrigIntegralsDeck}/>;
}
