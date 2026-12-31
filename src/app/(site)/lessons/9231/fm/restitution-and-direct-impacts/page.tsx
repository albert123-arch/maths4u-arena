import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fmDirectImpactsDeck} from "@/lib/public-fm-restitution-and-direct-impacts-deck";

export const metadata:Metadata={
  title:fmDirectImpactsDeck.name+" · 9231 Further Mechanics | Maths4U Arena",
  description:"Explore signed velocities, relative speeds, impulse and kinetic energy in direct collisions of smooth bodies.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fmDirectImpactsDeck}/>;
}
