import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fsNonparamRankNormalDeck} from "@/lib/public-fs-normal-rank-sum-tests-deck";

export const metadata:Metadata={
  title:fsNonparamRankNormalDeck.name+" · 9231 Further Probability and Statistics | Maths4U Arena",
  description:"Use the normal approximation to a pooled rank sum. Decide which group to follow, correct the observed integer and test for a shift in either direction.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fsNonparamRankNormalDeck}/>;
}
