import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fsNonparamMixedDeck} from "@/lib/public-fs-non-parametric-mixed-problems-deck";

export const metadata:Metadata={
  title:fsNonparamMixedDeck.name+" · 9231 Further Probability and Statistics | Maths4U Arena",
  description:"Select and apply sign, signed-rank and rank-sum tests in five investigations. Check exact tails, large-sample corrections and conclusions.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fsNonparamMixedDeck}/>;
}
