import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {amPracticalOptimisationDeck} from "@/lib/public-am-practical-optimisation-deck";

export const metadata:Metadata={
  title:amPracticalOptimisationDeck.name+" · Additional Mathematics 0606 | Maths4U Arena",
  description:"Build constraints, fold and turn a tray, minimise the material for a can and compare profits at feasible endpoints.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={amPracticalOptimisationDeck}/>;
}
