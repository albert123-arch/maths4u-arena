import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {simpleFunctionsDeck} from "@/lib/public-s7-representing-simple-functions-deck";

export const metadata:Metadata={
  title:simpleFunctionsDeck.name+" · Stage 7 Mathematics 0862 | Maths4U Arena",
  description:"Trace input-output diagrams, reverse a three-step machine and compare two donation rules using words, tables and expressions.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={simpleFunctionsDeck}/>;
}
