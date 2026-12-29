import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fsPgfModellingDeck} from "@/lib/public-fs-pgf-modelling-deck";

export const metadata:Metadata={
  title:fsPgfModellingDeck.name+" · 9231 Further Probability and Statistics | Maths4U Arena",
  description:"Test alternating scanners, limits, mixtures and conditional probabilities before combining capped runs in a deadline model.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fsPgfModellingDeck}/>;
}
