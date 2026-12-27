import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {amLogDerivativesDeck} from "@/lib/public-am-log-derivatives-deck";

export const metadata:Metadata={
  title:amLogDerivativesDeck.name+" · Additional Mathematics 0606 | Maths4U Arena",
  description:"Follow the gradient of a natural logarithm, map its allowed intervals and apply the chain rule to linear and curved arguments.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={amLogDerivativesDeck}/>;
}
