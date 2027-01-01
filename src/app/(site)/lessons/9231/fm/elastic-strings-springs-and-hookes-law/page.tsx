import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fmHookeModelsDeck} from "@/lib/public-fm-elastic-strings-springs-and-hookes-law-deck";

export const metadata:Metadata={
  title:fmHookeModelsDeck.name+" · 9231 Further Mechanics | Maths4U Arena",
  description:"Test a spring or string, interpret slackness and compression, and recover stiffness and modulus from force graphs.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fmHookeModelsDeck}/>;
}
