import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fmImpactParametersDeck} from "@/lib/public-fm-impact-parameters-energy-loss-deck";

export const metadata:Metadata={
  title:fmImpactParametersDeck.name+" · 9231 Further Mechanics | Maths4U Arena",
  description:"Recover hidden parameters from signed collision data, classify reversals and derive the kinetic energy loss.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fmImpactParametersDeck}/>;
}
