import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fsNonparamRankSumDeck} from "@/lib/public-fs-wilcoxon-rank-sum-tests-deck";

export const metadata:Metadata={
  title:fsNonparamRankSumDeck.name+" · 9231 Further Probability and Statistics | Maths4U Arena",
  description:"Compare independent groups by pooling and reversing their ranks. Count the exact null allocations and choose the appropriate Wilcoxon rank-sum critical value.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fsNonparamRankSumDeck}/>;
}
