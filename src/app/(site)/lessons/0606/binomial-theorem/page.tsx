import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {amBinomialDeck} from "@/lib/public-am-binomial-deck";

export const metadata:Metadata={
  title:amBinomialDeck.name+" · Additional Mathematics 0606 | Maths4U Arena",
  description:"Build Pascal’s triangle, link its entries to combinations and expand binomials with signs and two variables. Check the coefficients by substitution.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={amBinomialDeck}/>;
}
