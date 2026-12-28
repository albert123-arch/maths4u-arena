import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {s1CorrectionsDeck} from "@/lib/public-s1-corrections-deck";

export const metadata:Metadata={
  title:s1CorrectionsDeck.name+" · 9709 Probability & Statistics 1 | Maths4U Arena",
  description:"Repair records, recover two missing readings from moments and explore the variance limit for one extra observation.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={s1CorrectionsDeck}/>;
}
