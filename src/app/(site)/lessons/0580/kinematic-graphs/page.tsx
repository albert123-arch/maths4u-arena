import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {kinematicDeck} from "@/lib/public-kinematic-graphs-deck";

export const metadata:Metadata={
  title:kinematicDeck.name+" · IGCSE Mathematics 0580 | Maths4U Arena",
  description:"Draw distance graphs, compare stages of a journey and use area and gradient on linked speed and distance graphs.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={kinematicDeck}/>;
}
