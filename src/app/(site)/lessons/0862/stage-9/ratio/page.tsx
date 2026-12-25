import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {ratio9Deck} from "@/lib/public-s9-ratio-deck";

export const metadata:Metadata={
  title:ratio9Deck.name+" · Stage 9 Mathematics 0862 | Maths4U Arena",
  description:"Compare success rates and percentage shares, scale decimal ratios and test triangle lengths.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={ratio9Deck}/>;
}
