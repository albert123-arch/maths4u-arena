import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {s1FrequencySynthesisDeck} from "@/lib/public-s1-frequency-synthesis-deck";

export const metadata:Metadata={
  title:s1FrequencySynthesisDeck.name+" · 9709 Probability & Statistics 1 | Maths4U Arena",
  description:"Calculate exact and grouped spreads, read percentile cutoffs, test hidden variation and reconstruct repeated values.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={s1FrequencySynthesisDeck}/>;
}
