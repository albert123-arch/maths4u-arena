import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {commonTermsDeck} from "@/lib/public-s8-factorising-deck";

export const metadata:Metadata={
  title:commonTermsDeck.name+" · Stage 8 Mathematics 0862 | Maths4U Arena",
  description:"Find numerical and variable factors shared by two or three terms, test a factorisation and recover a missing side.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={commonTermsDeck}/>;
}
