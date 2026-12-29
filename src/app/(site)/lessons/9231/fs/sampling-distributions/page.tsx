import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fsSamplingDeck} from "@/lib/public-fs-sampling-distributions-deck";

export const metadata:Metadata={
  title:fsSamplingDeck.name+" · 9231 Further Probability and Statistics | Maths4U Arena",
  description:"Explore repeated sampling and unbiased estimation. Enumerate all ordered pairs, inspect the exact distribution of a sample mean and compare normal tail probabilities.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fsSamplingDeck}/>;
}
