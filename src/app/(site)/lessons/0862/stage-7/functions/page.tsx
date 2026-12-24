import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {contextFunctionsDeck} from "@/lib/public-s7-functions-deck";

export const metadata:Metadata={
  title:contextFunctionsDeck.name+" · Stage 7 Mathematics 0862 | Maths4U Arena",
  description:"Translate constant gaps and rates between words, ordered pairs, tables and expressions. Test a second input to distinguish two possible rules.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={contextFunctionsDeck}/>;
}
