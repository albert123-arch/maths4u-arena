import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fmPowerLimitsDeck} from "@/lib/public-fm-terminal-speed-limiting-distance-and-power-deck";

export const metadata:Metadata={
  title:fmPowerLimitsDeck.name+" · 9231 Further Mechanics | Maths4U Arena",
  description:"Compare steady speeds, finite stops and limiting distances. Predict how constant power changes speed and track the work done against resistance.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fmPowerLimitsDeck}/>;
}
