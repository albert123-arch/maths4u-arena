import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {amIntegratingPowersDeck} from "@/lib/public-am-integrating-powers-deck";

export const metadata:Metadata={
  title:amIntegratingPowersDeck.name+" · Additional Mathematics 0606 | Maths4U Arena",
  description:"Integrate sums, fractions and radicals with exact coefficients, check real domains and explore the exceptional exponent.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={amIntegratingPowersDeck}/>;
}
