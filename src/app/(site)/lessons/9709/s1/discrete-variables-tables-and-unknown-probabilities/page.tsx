import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {s1DistributionTablesDeck} from "@/lib/public-s1-distribution-tables-deck";

export const metadata:Metadata={
  title:s1DistributionTablesDeck.name+" · 9709 Probability & Statistics 1 | Maths4U Arena",
  description:"Build and validate discrete probability tables, calculate moments, match mean and variance cards and recover missing probabilities.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={s1DistributionTablesDeck}/>;
}
