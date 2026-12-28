import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {p3LinearisationDeck} from "@/lib/public-p3-linearisation-deck";

export const metadata:Metadata={
  title:p3LinearisationDeck.name+" · 9709 Pure Mathematics 3 | Maths4U Arena",
  description:"Select logarithmic axes, measure gradients and intercepts, recover the original constants and check a prediction.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={p3LinearisationDeck}/>;
}
