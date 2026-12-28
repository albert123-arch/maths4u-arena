import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {s1ConditionalProcessesDeck} from "@/lib/public-s1-conditional-processes-deck";

export const metadata:Metadata={
  title:s1ConditionalProcessesDeck.name+" · 9709 Probability & Statistics 1 | Maths4U Arena",
  description:"Mix source tables, follow transfers, update probabilities after a signal and calculate the distribution of a stopped game.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={s1ConditionalProcessesDeck}/>;
}
