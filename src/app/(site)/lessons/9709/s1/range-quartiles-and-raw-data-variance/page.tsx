import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {s1VariationDeck} from "@/lib/public-s1-variation-deck";

export const metadata:Metadata={
  title:s1VariationDeck.name+" · 9709 Probability & Statistics 1 | Maths4U Arena",
  description:"Compare spreads, trace quartile positions and explore the least sum of squared distances for individual readings.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={s1VariationDeck}/>;
}
