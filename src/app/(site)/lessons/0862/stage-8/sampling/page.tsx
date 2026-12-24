import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {sampleChoicesDeck} from "@/lib/public-s8-sampling-deck";

export const metadata:Metadata={
  title:sampleChoicesDeck.name+" · Stage 8 Mathematics 0862 | Maths4U Arena",
  description:"Compare museum visits, draw samples from a hundred-word story and design a balanced second check of examination papers.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={sampleChoicesDeck}/>;
}
