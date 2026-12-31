import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fmAdvancedObliqueDeck} from "@/lib/public-fm-advanced-oblique-impacts-deck";

export const metadata:Metadata={
  title:fmAdvancedObliqueDeck.name+" · 9231 Further Mechanics | Maths4U Arena",
  description:"Solve inverse, angle and energy problems for oblique impacts.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fmAdvancedObliqueDeck}/>;
}
