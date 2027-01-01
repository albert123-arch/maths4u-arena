import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fmFlightStagesDeck} from "@/lib/public-fm-multiple-projectiles-and-rebounds-deck";

export const metadata:Metadata={
  title:fmFlightStagesDeck.name+" · 9231 Further Mechanics | Maths4U Arena",
  description:"Synchronise two launch clocks and follow rebounds on smooth floors, walls and inclined planes.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fmFlightStagesDeck}/>;
}
