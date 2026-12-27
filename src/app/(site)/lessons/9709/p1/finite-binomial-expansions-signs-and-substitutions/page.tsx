import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {p1BinomialDeck} from "@/lib/public-p1-binomial-deck";

export const metadata:Metadata={
  title:p1BinomialDeck.name+" · 9709 Pure Mathematics 1 | Maths4U Arena",
  description:"Build Pascal’s triangle, keep both signed powers and collect every contribution after a polynomial substitution.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={p1BinomialDeck}/>;
}
