import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {p3FactorRemainderDeck} from "@/lib/public-p3-factor-remainder-deck";

export const metadata:Metadata={
  title:p3FactorRemainderDeck.name+" · 9709 Pure Mathematics 3 | Maths4U Arena",
  description:"Test factors at exact inputs, use remainders to recover coefficients and solve polynomial equations.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={p3FactorRemainderDeck}/>;
}
