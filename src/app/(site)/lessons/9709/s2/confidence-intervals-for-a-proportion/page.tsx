import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {s2ProportionIntervalsDeck as deck} from "@/lib/public-s2-confidence-intervals-for-a-proportion-deck";

export const metadata:Metadata={
  title:deck.name+" · 9709 Probability & Statistics 2 | Maths4U Arena",
  description:"Estimate a population proportion, diagnose standard error mistakes, simulate poll coverage and choose a sample size for a target margin.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={deck}/>;
}
