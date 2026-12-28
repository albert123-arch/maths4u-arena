import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {s1PooledVariationDeck} from "@/lib/public-s1-pooled-variation-deck";

export const metadata:Metadata={
  title:s1PooledVariationDeck.name+" · 9709 Probability & Statistics 1 | Maths4U Arena",
  description:"Check edited observations, recover a missing group and investigate how to keep a mean or standard deviation unchanged.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={s1PooledVariationDeck}/>;
}
