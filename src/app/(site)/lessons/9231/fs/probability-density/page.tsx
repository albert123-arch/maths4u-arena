import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fsDensityDeck} from "@/lib/public-fs-probability-density-deck";

export const metadata:Metadata={
  title:fsDensityDeck.name+" · 9231 Further Probability and Statistics | Maths4U Arena",
  description:"Explore density and interval probability with shaded graphs. Normalise a function, detect negative values and compare unconditional and conditional areas.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fsDensityDeck}/>;
}
