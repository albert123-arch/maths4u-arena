import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {amChangeBaseDeck} from "@/lib/public-am-change-base-deck";

export const metadata:Metadata={
  title:amChangeBaseDeck.name+" · Additional Mathematics 0606 | Maths4U Arena",
  description:"Derive the change-of-base formula, compare calculator methods, find exact ratios of exponents and solve equations with different logarithmic bases.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={amChangeBaseDeck}/>;
}
