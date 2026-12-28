import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {s1CodingDeck} from "@/lib/public-s1-coding-deck";

export const metadata:Metadata={
  title:s1CodingDeck.name+" · 9709 Probability & Statistics 1 | Maths4U Arena",
  description:"Decode a changed origin and scale, trace a reversed ordering and reconstruct missing observations using two independent totals.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={s1CodingDeck}/>;
}
