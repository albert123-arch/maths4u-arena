import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fsChiIndependenceDeck} from "@/lib/public-fs-contingency-tables-deck";

export const metadata:Metadata={
  title:fsChiIndependenceDeck.name+" · 9231 Further Probability and Statistics | Maths4U Arena",
  description:"Build observed and expected contingency tables. Preserve margins, test independence and explain association without a causal claim.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fsChiIndependenceDeck}/>;
}
