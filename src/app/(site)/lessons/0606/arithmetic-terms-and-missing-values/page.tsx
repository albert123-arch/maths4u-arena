import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {amArithmeticTermsDeck} from "@/lib/public-am-arithmetic-terms-deck";

export const metadata:Metadata={
  title:amArithmeticTermsDeck.name+" · Additional Mathematics 0606 | Maths4U Arena",
  description:"Find an arithmetic term, recover the first term and common difference from two positions, and check whether a target can occur.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={amArithmeticTermsDeck}/>;
}
