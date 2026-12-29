import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fsChiPoolingDeck} from "@/lib/public-fs-combining-categories-deck";

export const metadata:Metadata={
  title:fsChiPoolingDeck.name+" · 9231 Further Probability and Statistics | Maths4U Arena",
  description:"Combine categories using unrounded expected counts. Inspect both tails, recalculate contributions and check the final degrees of freedom.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fsChiPoolingDeck}/>;
}
