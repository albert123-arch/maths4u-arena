import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fmElasticOrbitDeck} from "@/lib/public-fm-elastic-circular-motion-deck";

export const metadata:Metadata={
  title:fmElasticOrbitDeck.name+" · 9231 Further Mechanics | Maths4U Arena",
  description:"Explore elastic conical pendulums in 3D, test a disc’s limiting speeds and solve for a suspended load through a smooth hole.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fmElasticOrbitDeck}/>;
}
