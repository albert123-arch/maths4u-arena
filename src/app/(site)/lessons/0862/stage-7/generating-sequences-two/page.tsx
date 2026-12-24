import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {generatingSequencesTwoDeck} from "@/lib/public-s7-generating-sequences-two-deck";

export const metadata:Metadata={
  title:generatingSequencesTwoDeck.name+" · Stage 7 Mathematics 0862 | Maths4U Arena",
  description:"Build growing patterns, count shared edges, reconstruct missing stages and check if a supply is enough.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={generatingSequencesTwoDeck}/>;
}
