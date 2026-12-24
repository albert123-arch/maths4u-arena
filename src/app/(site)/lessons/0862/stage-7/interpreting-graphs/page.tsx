import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {graphStoriesDeck} from "@/lib/public-s7-interpreting-graphs-deck";

export const metadata:Metadata={
  title:graphStoriesDeck.name+" · Stage 7 Mathematics 0862 | Maths4U Arena",
  description:"Read rates and starting values, interpret distance and speed graphs and test predictions by filling a rotating two-chamber tank.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={graphStoriesDeck}/>;
}
