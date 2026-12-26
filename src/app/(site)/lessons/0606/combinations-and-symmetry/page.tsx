import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {amCombinationsDeck} from "@/lib/public-am-combinations-deck";

export const metadata:Metadata={
  title:amCombinationsDeck.name+" · Additional Mathematics 0606 | Maths4U Arena",
  description:"Derive and simplify the combination formula, exchange a selection with its complement and compare neighbouring group sizes.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={amCombinationsDeck}/>;
}
