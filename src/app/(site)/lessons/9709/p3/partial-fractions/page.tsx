import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {p3PartialFractionsDeck} from "@/lib/public-p3-partial-fractions-deck";

export const metadata:Metadata={
  title:p3PartialFractionsDeck.name+" · 9709 Pure Mathematics 3 | Maths4U Arena",
  description:"Decompose rational expressions with distinct, repeated or quadratic factors and verify every coefficient.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={p3PartialFractionsDeck}/>;
}
