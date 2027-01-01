import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fmNonlinearDragDeck} from "@/lib/public-fm-quadratic-resistance-and-nonlinear-models-deck";

export const metadata:Metadata={
  title:fmNonlinearDragDeck.name+" · 9231 Further Mechanics | Maths4U Arena",
  description:"Select physical branches for quadratic drag, combine rise and fall and test a finite stop under additional braking.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fmNonlinearDragDeck}/>;
}
