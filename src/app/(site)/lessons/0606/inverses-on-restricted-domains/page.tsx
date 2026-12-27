import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {amInverseBranchesDeck} from "@/lib/public-am-inverse-branches-deck";

export const metadata:Metadata={
  title:amInverseBranchesDeck.name+" · Additional Mathematics 0606 | Maths4U Arena",
  description:"Choose the correct quadratic branch, exchange interval endpoints and undo square-root rules without losing domain conditions.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={amInverseBranchesDeck}/>;
}
