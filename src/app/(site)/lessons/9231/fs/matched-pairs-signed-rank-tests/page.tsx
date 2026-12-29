import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fsNonparamMatchedDeck} from "@/lib/public-fs-matched-pairs-signed-rank-tests-deck";

export const metadata:Metadata={
  title:fsNonparamMatchedDeck.name+" · 9231 Further Probability and Statistics | Maths4U Arena",
  description:"Compare two methods on the same jobs, rank the changes and make exact Wilcoxon decisions for a saving or a change in either direction.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fsNonparamMatchedDeck}/>;
}
