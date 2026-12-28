import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {s1FrequencyDeck} from "@/lib/public-s1-frequency-deck";

export const metadata:Metadata={
  title:s1FrequencyDeck.name+" · 9709 Probability & Statistics 1 | Maths4U Arena",
  description:"Trace repeated observations and middle ranks, test missing frequencies and compare midpoint estimates with median interpolation.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={s1FrequencyDeck}/>;
}
