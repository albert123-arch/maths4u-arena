import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fmSuspensionDeck} from "@/lib/public-fm-suspension-of-rigid-bodies-deck";

export const metadata:Metadata={
  title:fmSuspensionDeck.name+" · 9231 Further Mechanics | Maths4U Arena",
  description:"Suspend rigid bodies, locate the vertical through the centre of mass and find angles to edges and planes.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fmSuspensionDeck}/>;
}
