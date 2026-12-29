import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fsNonparamSignedDeck} from "@/lib/public-fs-single-sample-signed-rank-tests-deck";

export const metadata:Metadata={
  title:fsNonparamSignedDeck.name+" · 9231 Further Probability and Statistics | Maths4U Arena",
  description:"Order distances from a proposed median, compare positive and negative rank sums and work out exact one-sided and two-sided Wilcoxon decisions.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fsNonparamSignedDeck}/>;
}
