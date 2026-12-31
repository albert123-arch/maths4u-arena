import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fp2ParametricPolarArcLengthDeck} from "@/lib/public-fp2-parametric-and-polar-arc-length-deck";

export const metadata:Metadata={
  title:fp2ParametricPolarArcLengthDeck.name+" · 9231 Further Pure Mathematics 2 | Maths4U Arena",
  description:"Trace cycloids, astroids, spirals and cardioids. Compare chords and integrate parametric and polar speed over the correct interval.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fp2ParametricPolarArcLengthDeck}/>;
}
