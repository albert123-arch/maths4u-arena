import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {s2MeanIntervalsDeck as deck} from "@/lib/public-s2-confidence-intervals-for-a-mean-deck";

export const metadata:Metadata={
  title:deck.name+" · 9709 Probability & Statistics 2 | Maths4U Arena",
  description:"Choose a critical value, construct confidence intervals for a population mean, simulate coverage and control precision.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={deck}/>;
}
