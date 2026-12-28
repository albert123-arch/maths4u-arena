import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {s1DistinctArrangementsDeck} from "@/lib/public-s1-distinct-arrangements-deck";

export const metadata:Metadata={
  title:s1DistinctArrangementsDeck.name+" · 9709 Probability & Statistics 1 | Maths4U Arena",
  description:"Build ordered rows, handle a leading zero, and count exact gaps and relative orders among distinct objects.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={s1DistinctArrangementsDeck}/>;
}
