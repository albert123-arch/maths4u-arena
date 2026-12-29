import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fsIntervalProblemsDeck} from "@/lib/public-fs-further-interval-problems-deck";

export const metadata:Metadata={
  title:fsIntervalProblemsDeck.name+" · 9231 Further Probability and Statistics | Maths4U Arena",
  description:"Reverse confidence interval calculations to recover sample statistics, compare levels and plan a sample size or a matching two-sided test.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fsIntervalProblemsDeck}/>;
}
