import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fp1RationalMixedDeck} from "@/lib/public-fp1-rational-mixed-problems-deck";

export const metadata:Metadata={
  title:fp1RationalMixedDeck.name+" · 9231 Further Pure Mathematics 1 | Maths4U Arena",
  description:"Connect division, stationary points, ranges, changes of graph and exact inequalities in multi-part rational function problems.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fp1RationalMixedDeck}/>;
}
