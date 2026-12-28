import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {s1CombiningDeck} from "@/lib/public-s1-combining-deck";

export const metadata:Metadata={
  title:s1CombiningDeck.name+" · 9709 Probability & Statistics 1 | Maths4U Arena",
  description:"Balance unequal groups, solve for a missing size and reconstruct sums and square-sums to explain the combined spread.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={s1CombiningDeck}/>;
}
