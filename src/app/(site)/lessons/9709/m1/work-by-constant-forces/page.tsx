import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {m1WorkByForcesDeck} from "@/lib/public-m1-work-by-constant-forces-deck";

export const metadata:Metadata={
  title:m1WorkByForcesDeck.name+" · 9709 Mechanics | Maths4U Arena",
  description:"Resolve a constant force, explore work by weight and resistance, and combine positive and negative work in five models.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={m1WorkByForcesDeck}/>;
}
