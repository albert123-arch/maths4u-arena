import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {decimalOrderDeck} from "@/lib/public-s7-decimal-order-deck";

export const metadata:Metadata={
  title:decimalOrderDeck.name+" · Stage 7 Mathematics 0862 | Maths4U Arena",
  description:"Compare values by aligning decimal places, try hidden digits, order equivalent quantities and find numbers strictly between two readings.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={decimalOrderDeck}/>;
}
