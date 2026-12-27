import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {p1ArithmeticDeck} from "@/lib/public-p1-arithmetic-deck";

export const metadata:Metadata={
  title:p1ArithmeticDeck.name+" · 9709 Pure Mathematics 1 | Maths4U Arena",
  description:"Reconstruct a progression from observations, distinguish terms from partial sums and check every whole index against a boundary.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={p1ArithmeticDeck}/>;
}
