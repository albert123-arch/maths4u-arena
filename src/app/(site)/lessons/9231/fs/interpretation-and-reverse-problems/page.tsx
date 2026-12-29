import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fsChiReverseDeck} from "@/lib/public-fs-interpretation-and-reverse-problems-deck";

export const metadata:Metadata={
  title:fsChiReverseDeck.name+" · 9231 Further Probability and Statistics | Maths4U Arena",
  description:"Interpret cell contributions using conditional proportions. Reverse a test to recover counts, find a minimum sample size and bracket upper-tail probabilities.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fsChiReverseDeck}/>;
}
