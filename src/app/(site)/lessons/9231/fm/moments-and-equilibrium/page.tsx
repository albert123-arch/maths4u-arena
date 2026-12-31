import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fmMomentsDeck} from "@/lib/public-fm-moments-and-equilibrium-deck";

export const metadata:Metadata={
  title:fmMomentsDeck.name+" · 9231 Further Mechanics | Maths4U Arena",
  description:"Explore signed moments, perpendicular distances and the two conditions of equilibrium.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fmMomentsDeck}/>;
}
