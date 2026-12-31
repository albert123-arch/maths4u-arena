import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fp2TrigonometricPIDeck} from "@/lib/public-fp2-trigonometric-particular-integrals-deck";

export const metadata:Metadata={
  title:fp2TrigonometricPIDeck.name+" · 9231 Further Pure Mathematics 2 | Maths4U Arena",
  description:"Match sine and cosine coefficients, combine independent inputs and test a supplied product trial.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fp2TrigonometricPIDeck}/>;
}
