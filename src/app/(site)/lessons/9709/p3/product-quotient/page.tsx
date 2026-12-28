import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {p3ProductQuotientDeck} from "@/lib/public-p3-product-quotient-deck";

export const metadata:Metadata={
  title:p3ProductQuotientDeck.name+" · 9709 Pure Mathematics 3 | Maths4U Arena",
  description:"Derive the product rule from area changes, check quotient signs, keep excluded inputs and differentiate composite factors.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={p3ProductQuotientDeck}/>;
}
