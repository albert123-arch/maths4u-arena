import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {m1ForceComponentsDeck} from "@/lib/public-m1-components-and-resultants-deck";

export const metadata:Metadata={
  title:m1ForceComponentsDeck.name+" · 9709 Mechanics | Maths4U Arena",
  description:"Resolve forces using signed components, combine them graphically and numerically and check the force required for equilibrium.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={m1ForceComponentsDeck}/>;
}
