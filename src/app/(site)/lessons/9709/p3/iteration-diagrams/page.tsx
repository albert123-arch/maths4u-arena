import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {p3CobwebsDeck} from "@/lib/public-p3-iteration-diagrams-deck";

export const metadata:Metadata={
  title:p3CobwebsDeck.name+" · 9709 Pure Mathematics 3 | Maths4U Arena",
  description:"Trace staircases and cobwebs, distinguish convergence from cycles or growing errors and verify the last digit of a root.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={p3CobwebsDeck}/>;
}
