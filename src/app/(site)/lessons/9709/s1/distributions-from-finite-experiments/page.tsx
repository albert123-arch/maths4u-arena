import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {s1FiniteExperimentsDeck} from "@/lib/public-s1-finite-experiments-deck";

export const metadata:Metadata={
  title:s1FiniteExperimentsDeck.name+" · 9709 Probability & Statistics 1 | Maths4U Arena",
  description:"Build distributions of sums, gaps, extremes, products and unequal trial counts from elementary outcomes and verify both moments.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={s1FiniteExperimentsDeck}/>;
}
