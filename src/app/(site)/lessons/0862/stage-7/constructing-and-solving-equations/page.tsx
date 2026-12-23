import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {equationStoriesDeck} from "@/lib/public-s7-equation-stories-deck";

export const metadata:Metadata={
  title:equationStoriesDeck.name+" · Stage 7 Mathematics 0862 | Maths4U Arena",
  description:"Write equations from stories, use inverse operations and test your solutions on a balance, a row of blocks and a triangular fence.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={equationStoriesDeck}/>;
}
