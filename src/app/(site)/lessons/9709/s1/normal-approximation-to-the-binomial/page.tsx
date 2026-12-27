import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {s1BinomialNormalDeck} from "@/lib/public-s1-binomial-normal-deck";

export const metadata:Metadata={
  title:s1BinomialNormalDeck.name+" · 9709 Probability & Statistics 1 | Maths4U Arena",
  description:"Test both expected counts, apply the continuity correction and compare exact binomial bars with normal areas.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={s1BinomialNormalDeck}/>;
}
