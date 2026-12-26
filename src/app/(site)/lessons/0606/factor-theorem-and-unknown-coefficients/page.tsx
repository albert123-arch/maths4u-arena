import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {amKnownFactorsDeck} from "@/lib/public-am-known-factors-deck";

export const metadata:Metadata={
  title:amKnownFactorsDeck.name+" · Additional Mathematics 0606 | Maths4U Arena",
  description:"Use a known factor to find missing coefficients. Investigate fractional roots, zero inputs and pairs of factor conditions.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={amKnownFactorsDeck}/>;
}
