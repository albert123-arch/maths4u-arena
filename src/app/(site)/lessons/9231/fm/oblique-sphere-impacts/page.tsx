import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fmSphereImpactsDeck} from "@/lib/public-fm-oblique-sphere-impacts-deck";

export const metadata:Metadata={
  title:fmSphereImpactsDeck.name+" · 9231 Further Mechanics | Maths4U Arena",
  description:"Trace two smooth spheres in plan and 3D. Resolve both velocities, calculate the contact impulse and reconstruct the outgoing vectors.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fmSphereImpactsDeck}/>;
}
