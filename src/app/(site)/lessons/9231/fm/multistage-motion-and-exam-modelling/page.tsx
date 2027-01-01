import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fmMotionStagesDeck} from "@/lib/public-fm-multistage-motion-and-exam-modelling-deck";

export const metadata:Metadata={
  title:fmMotionStagesDeck.name+" · 9231 Further Mechanics | Maths4U Arena",
  description:"Choose the first physical event, transfer position and velocity and check the next force law across five interactive two-stage motion problems.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fmMotionStagesDeck}/>;
}
