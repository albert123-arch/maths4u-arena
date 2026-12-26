import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {amFactorialsDeck} from "@/lib/public-am-factorials-deck";

export const metadata:Metadata={
  title:amFactorialsDeck.name+" · Additional Mathematics 0606 | Maths4U Arena",
  description:"Explore factorials and ordered selections. Insert a card, cancel common factors and explain the permutation formula by counting completions.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={amFactorialsDeck}/>;
}
