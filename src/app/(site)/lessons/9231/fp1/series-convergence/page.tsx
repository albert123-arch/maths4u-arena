import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fp1SeriesConvergenceDeck} from "@/lib/public-fp1-series-convergence-deck";

export const metadata:Metadata={
  title:fp1SeriesConvergenceDeck.name+" · 9231 Further Pure Mathematics 1 | Maths4U Arena",
  description:"Use finite partial sums to establish convergence, distinguish a tail from its first term and prove the least index for a given accuracy.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fp1SeriesConvergenceDeck}/>;
}
