import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {amLogLawsDeck} from "@/lib/public-am-log-laws-deck";

export const metadata:Metadata={
  title:amLogLawsDeck.name+" · Additional Mathematics 0606 | Maths4U Arena",
  description:"Build the product, quotient and power laws from exponents. Combine logarithms, test counterexamples and check solutions in the original equation.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={amLogLawsDeck}/>;
}
