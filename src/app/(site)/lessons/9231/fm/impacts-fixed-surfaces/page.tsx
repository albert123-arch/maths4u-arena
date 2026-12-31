import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fmFixedSurfaceDeck} from "@/lib/public-fm-impacts-fixed-surfaces-deck";

export const metadata:Metadata={
  title:fmFixedSurfaceDeck.name+" · 9231 Further Mechanics | Maths4U Arena",
  description:"Resolve signed components on a smooth wall and trace the effects of restitution on velocity, angle, impulse and kinetic energy.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fmFixedSurfaceDeck}/>;
}
