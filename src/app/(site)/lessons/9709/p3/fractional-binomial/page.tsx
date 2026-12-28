import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {p3FractionalBinomialDeck} from "@/lib/public-p3-fractional-binomial-deck";

export const metadata:Metadata={
  title:p3FractionalBinomialDeck.name+" · 9709 Pure Mathematics 3 | Maths4U Arena",
  description:"Expand rational powers, include inner and outside factors, test the strict validity interval and assess approximation error.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={p3FractionalBinomialDeck}/>;
}
