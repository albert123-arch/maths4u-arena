import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fmLinearDragDeck} from "@/lib/public-fm-linear-resistance-and-stopping-deck";

export const metadata:Metadata={
  title:fmLinearDragDeck.name+" · 9231 Further Mechanics | Maths4U Arena",
  description:"Solve linear resistance models and compare coasting, terminal velocity, upward launch, braking and a change of drive.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fmLinearDragDeck}/>;
}
