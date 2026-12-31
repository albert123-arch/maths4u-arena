import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fp2IntegratingFactorsDeck} from "@/lib/public-fp2-integrating-factors-deck";

export const metadata:Metadata={
  title:fp2IntegratingFactorsDeck.name+" · 9231 Further Pure Mathematics 2 | Maths4U Arena",
  description:"Derive the integrating factor for a first-order linear equation and investigate solution families, slopes and initial values on five interactive graphs.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fp2IntegratingFactorsDeck}/>;
}
