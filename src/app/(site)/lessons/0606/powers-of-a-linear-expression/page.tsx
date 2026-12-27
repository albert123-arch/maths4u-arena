import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {amLinearPowerIntegralsDeck} from "@/lib/public-am-linear-power-integrals-deck";

export const metadata:Metadata={
  title:amLinearPowerIntegralsDeck.name+" · Additional Mathematics 0606 | Maths4U Arena",
  description:"Integrate rational powers of a linear expression. Explore signed inner factors, test roots and denominators, and recover a curve through a given point.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={amLinearPowerIntegralsDeck}/>;
}
