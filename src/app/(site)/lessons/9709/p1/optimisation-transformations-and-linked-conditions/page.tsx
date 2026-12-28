import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {p1OptimisationDeck} from "@/lib/public-p1-optimisation-deck";

export const metadata:Metadata={
  title:p1OptimisationDeck.name+" · 9709 Pure Mathematics 1 | Maths4U Arena",
  description:"Optimise a design under constraints, test an excluded bound and use stationary points to transform or recover a cubic.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={p1OptimisationDeck}/>;
}
