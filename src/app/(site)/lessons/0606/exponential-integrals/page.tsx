import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {amExponentialIntegralsDeck} from "@/lib/public-am-exponential-integrals-deck";

export const metadata:Metadata={
  title:amExponentialIntegralsDeck.name+" · Additional Mathematics 0606 | Maths4U Arena",
  description:"Integrate exponentials with linear exponents, match rates, fit exact heights and compare consecutive changes with interactive graphs.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={amExponentialIntegralsDeck}/>;
}
