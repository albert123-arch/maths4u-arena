import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fp2InverseDerivativesDeck} from "@/lib/public-fp2-inverse-derivatives-deck";

export const metadata:Metadata={
  title:fp2InverseDerivativesDeck.name+" · 9231 Further Pure Mathematics 2 | Maths4U Arena",
  description:"Use principal ranges to derive inverse trigonometric and hyperbolic derivatives, then test domains, chain factors and products.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fp2InverseDerivativesDeck}/>;
}
