import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {trialRecordsDeck} from "@/lib/public-s7-experimental-probabilities-deck";

export const metadata:Metadata={
  title:trialRecordsDeck.name+" · Stage 7 Mathematics 0862 | Maths4U Arena",
  description:"Compare experiment and theory with hidden bags, repeatable trials and running estimates of digit frequencies.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={trialRecordsDeck}/>;
}
