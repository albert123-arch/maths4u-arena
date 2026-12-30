import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fp1RationalRangeDeck} from "@/lib/public-fp1-rational-function-range-deck";

export const metadata:Metadata={
  title:fp1RationalRangeDeck.name+" · 9231 Further Pure Mathematics 1 | Maths4U Arena",
  description:"Prove the range of rational functions using horizontal slices, exact discriminants, turning points, excluded values and limiting heights.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fp1RationalRangeDeck}/>;
}
