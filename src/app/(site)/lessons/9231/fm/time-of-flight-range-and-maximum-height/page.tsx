import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fmFlightEventsDeck} from "@/lib/public-fm-time-of-flight-range-and-maximum-height-deck";

export const metadata:Metadata={
  title:fmFlightEventsDeck.name+" · 9231 Further Mechanics | Maths4U Arena",
  description:"Find an apex, distinguish a return from a landing and compare ranges with five time-controlled trajectories.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fmFlightEventsDeck}/>;
}
