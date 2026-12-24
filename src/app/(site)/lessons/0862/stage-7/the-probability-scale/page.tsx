import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {chanceMarksDeck} from "@/lib/public-s7-the-probability-scale-deck";

export const metadata:Metadata={
  title:chanceMarksDeck.name+" · Stage 7 Mathematics 0862 | Maths4U Arena",
  description:"Order chances from zero to one, compare predictions with observed results and test claims about fair draws.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={chanceMarksDeck}/>;
}
