import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fmFlightTargetsDeck} from "@/lib/public-fm-targets-obstacles-and-inclined-planes-deck";

export const metadata:Metadata={
  title:fmFlightTargetsDeck.name+" · 9231 Further Mechanics | Maths4U Arena",
  description:"Test wall clearance, roof width, launch limits and the first landing on an incline.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fmFlightTargetsDeck}/>;
}
