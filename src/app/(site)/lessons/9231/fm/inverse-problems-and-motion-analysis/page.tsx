import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fmInverseMotionDeck} from "@/lib/public-fm-inverse-problems-and-motion-analysis-deck";

export const metadata:Metadata={
  title:fmInverseMotionDeck.name+" · 9231 Further Mechanics | Maths4U Arena",
  description:"Infer a force from velocity and position readings. Test the first turn, compare speed candidates and prove when a limiting position cannot be reached.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fmInverseMotionDeck}/>;
}
