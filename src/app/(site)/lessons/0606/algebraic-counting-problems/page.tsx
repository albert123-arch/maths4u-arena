import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {amCountEquationsDeck} from "@/lib/public-am-count-equations-deck";

export const metadata:Metadata={
  title:amCountEquationsDeck.name+" · Additional Mathematics 0606 | Maths4U Arena",
  description:"Solve equations involving ordered selections, pairs, factorials and adjacent group sizes. Check every solution against the counting conditions.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={amCountEquationsDeck}/>;
}
