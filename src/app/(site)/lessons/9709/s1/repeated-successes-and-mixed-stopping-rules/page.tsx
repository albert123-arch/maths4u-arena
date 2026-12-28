import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {s1SuccessSequencesDeck} from "@/lib/public-s1-success-sequences-deck";

export const metadata:Metadata={
  title:s1SuccessSequencesDeck.name+" · 9709 Probability & Statistics 1 | Maths4U Arena",
  description:"Fix success positions, compare two waiting processes, draw without replacement and enumerate complete races.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={s1SuccessSequencesDeck}/>;
}
