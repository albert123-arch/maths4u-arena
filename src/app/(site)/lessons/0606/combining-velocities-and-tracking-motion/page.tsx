import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {amVelocityCompositionDeck} from "@/lib/public-am-velocity-composition-deck";

export const metadata:Metadata={
  title:amVelocityCompositionDeck.name+" · Additional Mathematics 0606 | Maths4U Arena",
  description:"Compare still-water and ground velocities, correct drift and use a shared clock to test when two moving objects meet.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={amVelocityCompositionDeck}/>;
}
