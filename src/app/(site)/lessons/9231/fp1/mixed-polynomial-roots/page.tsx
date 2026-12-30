import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fp1RootsMixedDeck} from "@/lib/public-fp1-mixed-polynomial-roots-deck";

export const metadata:Metadata={
  title:fp1RootsMixedDeck.name+" · 9231 Further Pure Mathematics 1 | Maths4U Arena",
  description:"Choose a root method, construct equations for pairs, compare two-stage substitutions and recover missing coefficients from transformed sums.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fp1RootsMixedDeck}/>;
}
