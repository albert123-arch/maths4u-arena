import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {s1PairedStemsDeck} from "@/lib/public-s1-paired-stems-deck";

export const metadata:Metadata={
  title:s1PairedStemsDeck.name+" · 9709 Probability & Statistics 1 | Maths4U Arena",
  description:"Construct paired stem diagrams, compare centres and spread, restore a missing observation and combine samples by their totals.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={s1PairedStemsDeck}/>;
}
