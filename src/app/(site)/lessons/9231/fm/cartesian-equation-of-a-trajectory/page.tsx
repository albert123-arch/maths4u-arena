import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fmTrajectoryDeck} from "@/lib/public-fm-cartesian-equation-of-a-trajectory-deck";

export const metadata:Metadata={
  title:fmTrajectoryDeck.name+" · 9231 Further Mechanics | Maths4U Arena",
  description:"Derive the trajectory equation, compare it with a straight ray and recover launch data from a measured curve.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fmTrajectoryDeck}/>;
}
