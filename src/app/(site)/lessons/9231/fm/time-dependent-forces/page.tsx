import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fmTimeForcesDeck} from "@/lib/public-fm-time-dependent-forces-deck";

export const metadata:Metadata={
  title:fmTimeForcesDeck.name+" · 9231 Further Mechanics | Maths4U Arena",
  description:"Integrate polynomial, exponential, periodic and rational forces and compare changing momentum with measured position.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fmTimeForcesDeck}/>;
}
