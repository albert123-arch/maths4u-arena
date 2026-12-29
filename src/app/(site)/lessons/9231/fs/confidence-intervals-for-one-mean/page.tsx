import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fsMeanIntervalDeck} from "@/lib/public-fs-confidence-intervals-for-one-mean-deck";

export const metadata:Metadata={
  title:fsMeanIntervalDeck.name+" · 9231 Further Probability and Statistics | Maths4U Arena",
  description:"Construct Student and normal intervals for a population mean. Explore their width, sample size, assumptions and repeated-sampling coverage.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fsMeanIntervalDeck}/>;
}
