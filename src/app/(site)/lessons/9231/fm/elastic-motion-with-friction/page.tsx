import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fmElasticFrictionDeck} from "@/lib/public-fm-elastic-motion-with-friction-deck";

export const metadata:Metadata={
  title:fmElasticFrictionDeck.name+" · 9231 Further Mechanics | Maths4U Arena",
  description:"Check static friction, compare rough-track stops and discover when a slack string changes the energy equation.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fmElasticFrictionDeck}/>;
}
