import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {s1TablesConditioningDeck} from "@/lib/public-s1-tables-conditioning-deck";

export const metadata:Metadata={
  title:s1TablesConditioningDeck.name+" · 9709 Probability & Statistics 1 | Maths4U Arena",
  description:"Rebuild missing cells, choose the conditioning group and test independence exactly with tables, rate comparisons and reverse probabilities.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={s1TablesConditioningDeck}/>;
}
