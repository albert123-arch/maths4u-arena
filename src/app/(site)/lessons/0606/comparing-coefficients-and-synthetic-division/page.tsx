import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {amSyntheticDeck} from "@/lib/public-am-synthetic-deck";

export const metadata:Metadata={
  title:amSyntheticDeck.name+" · Additional Mathematics 0606 | Maths4U Arena",
  description:"Recover a quadratic factor by comparing coefficients or using synthetic division. Test roots, keep missing powers and check non-monic divisors.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={amSyntheticDeck}/>;
}
