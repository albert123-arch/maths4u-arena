import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fsChiEstimatedDeck} from "@/lib/public-fs-estimated-discrete-models-deck";

export const metadata:Metadata={
  title:fsChiEstimatedDeck.name+" · 9231 Further Probability and Statistics | Maths4U Arena",
  description:"Fit binomial, Poisson and geometric probabilities from original observations. Explore grouping, estimated parameters and changing reference rows.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fsChiEstimatedDeck}/>;
}
