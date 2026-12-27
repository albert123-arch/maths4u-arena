import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {amTrigDerivativesDeck} from "@/lib/public-am-trig-derivatives-deck";

export const metadata:Metadata={
  title:amTrigDerivativesDeck.name+" · Additional Mathematics 0606 | Maths4U Arena",
  description:"Link sine, cosine and tangent to their gradients in radians. Test shifted angles, missing points, sums and the chain rule.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={amTrigDerivativesDeck}/>;
}
