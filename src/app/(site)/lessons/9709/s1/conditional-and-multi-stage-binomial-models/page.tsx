import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {s1MixedBinomialDeck} from "@/lib/public-s1-mixed-binomial-deck";

export const metadata:Metadata={
  title:s1MixedBinomialDeck.name+" · 9709 Probability & Statistics 1 | Maths4U Arena",
  description:"Combine independent groups, update a shared machine choice, count batches and condition on observed totals.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={s1MixedBinomialDeck}/>;
}
