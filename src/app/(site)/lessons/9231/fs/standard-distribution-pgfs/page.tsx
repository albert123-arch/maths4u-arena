import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fsPgfStandardDeck} from "@/lib/public-fs-standard-distribution-pgfs-deck";

export const metadata:Metadata={
  title:fsPgfStandardDeck.name+" · 9231 Further Probability and Statistics | Maths4U Arena",
  description:"Derive the four standard PGFs, compare coefficients and decide whether the first success counts as a trial.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fsPgfStandardDeck}/>;
}
