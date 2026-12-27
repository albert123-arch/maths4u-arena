import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {amExponentialDerivativesDeck} from "@/lib/public-am-exponential-derivatives-deck";

export const metadata:Metadata={
  title:amExponentialDerivativesDeck.name+" · Additional Mathematics 0606 | Maths4U Arena",
  description:"Compare an exponential curve with its tangent, test shifts, apply the chain rule and use measured gradients to recover unknown coefficients.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={amExponentialDerivativesDeck}/>;
}
