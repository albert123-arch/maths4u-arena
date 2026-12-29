import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fsChiSpecifiedDeck} from "@/lib/public-fs-specified-discrete-models-deck";

export const metadata:Metadata={
  title:fsChiSpecifiedDeck.name+" · 9231 Further Probability and Statistics | Maths4U Arena",
  description:"Test specified uniform, binomial, geometric and Poisson laws using complete frequency tables, pooled tails and interactive comparisons.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fsChiSpecifiedDeck}/>;
}
