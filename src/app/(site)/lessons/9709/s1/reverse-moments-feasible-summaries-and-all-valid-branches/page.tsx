import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {s1ReconstructionDeck} from "@/lib/public-s1-reconstruction-deck";

export const metadata:Metadata={
  title:s1ReconstructionDeck.name+" · 9709 Probability & Statistics 1 | Maths4U Arena",
  description:"Test a proposed square-sum, recover every valid count and sign, and construct real observations that fit the summaries.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={s1ReconstructionDeck}/>;
}
