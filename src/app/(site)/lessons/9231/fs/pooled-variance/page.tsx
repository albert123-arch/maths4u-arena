import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fsPooledVarianceDeck} from "@/lib/public-fs-pooled-variance-deck";

export const metadata:Metadata={
  title:fsPooledVarianceDeck.name+" · 9231 Further Probability and Statistics | Maths4U Arena",
  description:"Compare within-group and overall variation. Compute a pooled variance from observations, totals or variance estimates and reverse the calculation.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fsPooledVarianceDeck}/>;
}
