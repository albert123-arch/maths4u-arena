import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fsIndependentTDeck} from "@/lib/public-fs-independent-t-tests-deck";

export const metadata:Metadata={
  title:fsIndependentTDeck.name+" · 9231 Further Probability and Statistics | Maths4U Arena",
  description:"Test a signed difference between two independent normal means, from pooled standard errors to nonzero reference gaps and contextual conclusions.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fsIndependentTDeck}/>;
}
