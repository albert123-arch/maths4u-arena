import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fsPiecewiseDensityDeck} from "@/lib/public-fs-piecewise-density-deck";

export const metadata:Metadata={
  title:fsPiecewiseDensityDeck.name+" · 9231 Further Probability and Statistics | Maths4U Arena",
  description:"Build piecewise densities from areas and slopes. Split events across joins and gaps, recover constants and compare conditional and independent probabilities.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fsPiecewiseDensityDeck}/>;
}
