import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {amPowerDerivativesDeck} from "@/lib/public-am-power-derivatives-deck";

export const metadata:Metadata={
  title:amPowerDerivativesDeck.name+" · Additional Mathematics 0606 | Maths4U Arena",
  description:"Differentiate sums of rational powers, compare square and cube roots, test the domain and find a coefficient from a target gradient.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={amPowerDerivativesDeck}/>;
}
