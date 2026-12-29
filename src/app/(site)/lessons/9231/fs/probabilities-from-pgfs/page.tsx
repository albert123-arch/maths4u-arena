import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fsPgfExtractDeck} from "@/lib/public-fs-probabilities-from-pgfs-deck";

export const metadata:Metadata={
  title:fsPgfExtractDeck.name+" · 9231 Further Probability and Statistics | Maths4U Arena",
  description:"Recover coefficients and cumulative probabilities from shifted powers, squared denominators, exponentials and partial fractions.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fsPgfExtractDeck}/>;
}
