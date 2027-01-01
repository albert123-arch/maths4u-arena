import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fmConicalDeck} from "@/lib/public-fm-conical-pendulums-and-smooth-surfaces-deck";

export const metadata:Metadata={
  title:fmConicalDeck.name+" · 9231 Further Mechanics | Maths4U Arena",
  description:"Explore a conical pendulum, a smooth spherical bowl and an upright cone with animated 3D orbits, axial sections and resolved forces.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fmConicalDeck}/>;
}
