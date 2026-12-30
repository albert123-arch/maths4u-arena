import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fp1InvariantLinesDeck} from "@/lib/public-fp1-invariant-lines-deck";

export const metadata:Metadata={
  title:fp1InvariantLinesDeck.name+" · 9231 Further Pure Mathematics 1 | Maths4U Arena",
  description:"Test line directions and offsets. Include vertical candidates, detect collapse and recover the matrix parameter that preserves a whole line.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fp1InvariantLinesDeck}/>;
}
