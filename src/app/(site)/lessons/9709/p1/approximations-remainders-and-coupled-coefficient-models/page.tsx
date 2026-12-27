import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {p1BinomialApproximationsDeck} from "@/lib/public-p1-binomial-approximations-deck";

export const metadata:Metadata={
  title:p1BinomialApproximationsDeck.name+" · 9709 Pure Mathematics 1 | Maths4U Arena",
  description:"Choose the correct input, measure a finite binomial remainder, check rounding and derive coefficient ranges under linked conditions.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={p1BinomialApproximationsDeck}/>;
}
