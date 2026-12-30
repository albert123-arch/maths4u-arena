import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fp2IntegratingInversesDeck} from "@/lib/public-fp2-integrating-inverses-deck";

export const metadata:Metadata={
  title:fp2IntegratingInversesDeck.name+" · 9231 Further Pure Mathematics 2 | Maths4U Arena",
  description:"Integrate inverse functions by parts, handle a returning integral and convert a trigonometric denominator using a half angle.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fp2IntegratingInversesDeck}/>;
}
