import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {s1InverseApplicationsDeck} from "@/lib/public-s1-inverse-applications-deck";

export const metadata:Metadata={
  title:s1InverseApplicationsDeck.name+" · 9709 Probability & Statistics 1 | Maths4U Arena",
  description:"Recover missing scores, transform distributions and compare entry fees, expected rewards, loss probabilities and variation.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={s1InverseApplicationsDeck}/>;
}
