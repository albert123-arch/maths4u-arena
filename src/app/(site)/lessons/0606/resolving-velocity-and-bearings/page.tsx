import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {amVelocityBearingsDeck} from "@/lib/public-am-velocity-bearings-deck";

export const metadata:Metadata={
  title:amVelocityBearingsDeck.name+" · Additional Mathematics 0606 | Maths4U Arena",
  description:"Compare an angle measured from east with a compass bearing. Recover velocity components and follow displacement over time.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={amVelocityBearingsDeck}/>;
}
