import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fsPiecewiseTransformDeck} from "@/lib/public-fs-piecewise-transformations-deck";

export const metadata:Metadata={
  title:fsPiecewiseTransformDeck.name+" · 9231 Further Probability and Statistics | Maths4U Arena",
  description:"Transport joins and gaps through a change of variable. Find complete event intervals for squares and absolute values, clip at unequal endpoints and combine both density contributions.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fsPiecewiseTransformDeck}/>;
}
