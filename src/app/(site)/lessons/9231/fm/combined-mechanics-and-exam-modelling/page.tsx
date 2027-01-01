import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fmReleaseStagesDeck} from "@/lib/public-fm-combined-mechanics-and-exam-modelling-deck";

export const metadata:Metadata={
  title:fmReleaseStagesDeck.name+" · 9231 Further Mechanics | Maths4U Arena",
  description:"Connect energy, momentum, circular motion and projectile equations by matching position and velocity at each event.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fmReleaseStagesDeck}/>;
}
