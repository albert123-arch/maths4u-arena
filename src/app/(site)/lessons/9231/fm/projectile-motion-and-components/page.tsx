import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fmLaunchDataDeck} from "@/lib/public-fm-projectile-motion-and-components-deck";

export const metadata:Metadata={
  title:fmLaunchDataDeck.name+" · 9231 Further Mechanics | Maths4U Arena",
  description:"Resolve launch velocities and follow five projectiles from release to the ground. Compare height with displacement and speed with velocity.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fmLaunchDataDeck}/>;
}
