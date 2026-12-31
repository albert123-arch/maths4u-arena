import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fp2DependentChangeDeck} from "@/lib/public-fp2-change-dependent-variable-deck";

export const metadata:Metadata={
  title:fp2DependentChangeDeck.name+" · 9231 Further Pure Mathematics 2 | Maths4U Arena",
  description:"Change the unknown function, translate both initial conditions and recover a valid inverse on the correct interval.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fp2DependentChangeDeck}/>;
}
