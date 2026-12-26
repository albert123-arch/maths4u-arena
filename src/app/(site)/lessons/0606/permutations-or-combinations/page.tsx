import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {amCountOrderDeck} from "@/lib/public-am-count-order-deck";

export const metadata:Metadata={
  title:amCountOrderDeck.name+" · Additional Mathematics 0606 | Maths4U Arena",
  description:"Decide when order matters. Swap cards, organise line-ups and compare labelled positions with unordered groups.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={amCountOrderDeck}/>;
}
